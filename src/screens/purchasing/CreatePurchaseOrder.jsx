import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ClipboardList, Plus, Trash2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import PageHeader from "@/components/shared/PageHeader";
import SectionCard from "@/components/shared/SectionCard";
import { useVendors, useWarehouses, useItems, useCreatePurchaseOrder, useCreatePoLine } from "@/lib/hooks/useResources";
import { useOrg } from "@/lib/org/OrgContext";
import { formatCurrency } from "@/lib/format";
import { useToast } from "@/components/ui/use-toast";

export default function CreatePurchaseOrder() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { activeOrgId } = useOrg();
  const { data: vendors } = useVendors();
  const { data: warehouses } = useWarehouses();
  const { data: items } = useItems();
  const createPoMut = useCreatePurchaseOrder();
  const createLineMut = useCreatePoLine();

  const [form, setForm] = useState({
    vendorId: "", warehouseId: "", expectedDate: "",
    shippingMethod: "", paymentTerms: "", notes: "",
    approvalRequired: false,
  });
  const [lines, setLines] = useState([]);

  const set = (field, value) => setForm((p) => ({ ...p, [field]: value }));

  const addLine = () => {
    setLines((p) => [...p, { itemId: "", quantity: 1, unitCost: 0, tempId: Date.now() }]);
  };

  const updateLine = (tempId, field, value) => {
    setLines((p) => p.map((l) => l.tempId === tempId ? { ...l, [field]: value } : l));
    if (field === "itemId") {
      const item = items?.find((i) => i.id === value);
      if (item) {
        setLines((p) => p.map((l) => l.tempId === tempId ? { ...l, unitCost: item.standardCost || 0, itemName: item.name, itemNumber: item.itemNumber, unitOfMeasure: item.unitOfMeasure } : l));
      }
    }
  };

  const removeLine = (tempId) => setLines((p) => p.filter((l) => l.tempId !== tempId));

  const subtotal = lines.reduce((sum, l) => sum + (Number(l.quantity) || 0) * (Number(l.unitCost) || 0), 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.vendorId) {
      toast({ title: "Select a vendor", variant: "destructive" });
      return;
    }
    if (lines.length === 0) {
      toast({ title: "Add at least one line", variant: "destructive" });
      return;
    }
    const vendor = vendors?.find((v) => v.id === form.vendorId);
    const warehouse = warehouses?.find((w) => w.id === form.warehouseId);

    try {
      const po = await createPoMut.mutateAsync({
        organizationId: activeOrgId,
        vendorId: form.vendorId, vendorName: vendor?.name,
        warehouseId: form.warehouseId || undefined, warehouseName: warehouse?.name,
        status: "draft",
        expectedDate: form.expectedDate || undefined,
        shippingMethod: form.shippingMethod || undefined,
        paymentTerms: form.paymentTerms || undefined,
        notes: form.notes || undefined,
        approvalRequired: form.approvalRequired,
        subtotal, grandTotal: subtotal,
      });

      // Create all lines
      for (const line of lines) {
        const item = items?.find((i) => i.id === line.itemId);
        if (!item) continue;
        await createLineMut.mutateAsync({
          organizationId: activeOrgId,
          poId: po.id, poNumber: po.poNumber,
          lineNumber: 1,
          itemId: item.id, itemNumber: item.itemNumber, itemName: item.name,
          itemDescription: item.description,
          quantity: Number(line.quantity), unitOfMeasure: item.unitOfMeasure,
          unitCost: Number(line.unitCost),
          lineTotal: Number(line.quantity) * Number(line.unitCost),
          expectedDate: form.expectedDate || undefined,
        });
      }

      toast({ title: "Purchase order created", description: po.poNumber });
      navigate(`/purchase-orders/${po.id}`);
    } catch (err) {
      toast({ title: "Error creating PO", description: err.message, variant: "destructive" });
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="New Purchase Order"
        description="Create a draft PO with line items."
        icon={ClipboardList}
        breadcrumbs={[{ label: "Purchase Orders", to: "/purchase-orders" }, { label: "New" }]}
        actions={<Button variant="outline" onClick={() => navigate("/purchase-orders")}><ArrowLeft className="w-4 h-4" /> Cancel</Button>}
      />

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SectionCard title="Vendor & Warehouse" className="md:col-span-2">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Vendor *</Label>
                <Select value={form.vendorId} onValueChange={(v) => set("vendorId", v)}>
                  <SelectTrigger><SelectValue placeholder="Select vendor" /></SelectTrigger>
                  <SelectContent>
                    {vendors?.map((v) => <SelectItem key={v.id} value={v.id}>{v.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Warehouse</Label>
                <Select value={form.warehouseId} onValueChange={(v) => set("warehouseId", v)}>
                  <SelectTrigger><SelectValue placeholder="Select warehouse" /></SelectTrigger>
                  <SelectContent>
                    {warehouses?.map((w) => <SelectItem key={w.id} value={w.id}>{w.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Details">
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label>Expected Date</Label>
                <Input type="date" value={form.expectedDate} onChange={(e) => set("expectedDate", e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Shipping Method</Label>
                <Input value={form.shippingMethod} onChange={(e) => set("shippingMethod", e.target.value)} placeholder="Ground, Freight…" />
              </div>
            </div>
          </SectionCard>
        </div>

        <SectionCard
          title="Line Items"
          actions={<Button type="button" size="sm" variant="outline" onClick={addLine}><Plus className="w-3.5 h-3.5" /> Add Line</Button>}
          noBodyPadding
        >
          {lines.length === 0 ? (
            <div className="py-12 text-center text-sm text-muted-foreground">No lines yet. Click "Add Line" to add items.</div>
          ) : (
            <div className="divide-y divide-border">
              <div className="grid grid-cols-[1fr_80px_100px_40px] gap-2 px-4 py-2 text-xs font-medium text-muted-foreground">
                <span>Item</span>
                <span>Qty</span>
                <span>Unit Cost</span>
                <span />
              </div>
              {lines.map((line) => (
                <div key={line.tempId} className="grid grid-cols-[1fr_80px_100px_40px] gap-2 px-4 py-2 items-center">
                  <Select value={line.itemId} onValueChange={(v) => updateLine(line.tempId, "itemId", v)}>
                    <SelectTrigger className="h-8"><SelectValue placeholder="Select item" /></SelectTrigger>
                    <SelectContent>
                      {items?.map((i) => <SelectItem key={i.id} value={i.id}>{i.itemNumber} — {i.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <Input type="number" step="0.01" min="0" value={line.quantity} onChange={(e) => updateLine(line.tempId, "quantity", e.target.value)} className="h-8" />
                  <Input type="number" step="0.01" min="0" value={line.unitCost} onChange={(e) => updateLine(line.tempId, "unitCost", e.target.value)} className="h-8" />
                  <button type="button" onClick={() => removeLine(line.tempId)} className="text-muted-foreground hover:text-destructive p-1">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
          <div className="flex justify-end px-4 py-3 border-t border-border">
            <div className="text-sm">
              <span className="text-muted-foreground mr-3">Subtotal</span>
              <span className="font-semibold">{formatCurrency(subtotal)}</span>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Additional Info">
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label>Payment Terms</Label>
              <Input value={form.paymentTerms} onChange={(e) => set("paymentTerms", e.target.value)} placeholder="Net 30, Net 60…" />
            </div>
            <div className="space-y-1.5">
              <Label>Notes</Label>
              <Textarea value={form.notes} onChange={(e) => set("notes", e.target.value)} rows={2} />
            </div>
          </div>
        </SectionCard>

        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => navigate("/purchase-orders")}>Cancel</Button>
          <Button type="submit" disabled={createPoMut.isPending || createLineMut.isPending}>Create Draft PO</Button>
        </div>
      </form>
    </div>
  );
}