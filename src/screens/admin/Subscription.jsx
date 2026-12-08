import React from "react";
import { CreditCard, Check, Download, Sparkles, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import PageHeader from "@/components/shared/PageHeader";
import SectionCard from "@/components/shared/SectionCard";
import { useOrg } from "@/lib/org/OrgContext";
import { PLANS, planByKey } from "@/lib/entitlements";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";
import { toast } from "@/components/ui/use-toast";

export default function Subscription() {
  const { activeOrg } = useOrg();
  const current = planByKey(activeOrg.subscriptionPlan);
  const isTrialing = activeOrg.status === "trialing";

  return (
    <div className="space-y-6 wt-animate-in">
      <PageHeader
        breadcrumbs={[{ label: "Administration" }, { label: "Subscription" }]}
        title="Subscription"
        description="Manage your plan, billing, and feature entitlements."
        icon={CreditCard}
      />

      {/* Current plan */}
      <SectionCard>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="grid place-items-center h-12 w-12 rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold">{current.name}</h3>
                {isTrialing && <Badge className="bg-violet-500/15 text-violet-300 border-violet-500/30">Trial</Badge>}
                <Badge variant="outline" className="capitalize">{activeOrg.status}</Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-0.5">{formatCurrency(current.price)}/month · {current.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isTrialing && (
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Trial ends</p>
                <p className="text-sm font-medium">{new Date(activeOrg.trialEndsAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
              </div>
            )}
            <Button variant="outline" size="sm" onClick={() => toast({ title: "Contact support", description: "To cancel your subscription, please contact Base44 support." })}>Cancel</Button>
            <Button size="sm" className="gap-1" onClick={() => document.getElementById("available-plans")?.scrollIntoView({ behavior: "smooth" })}>Upgrade <ArrowUpRight className="w-3.5 h-3.5" /></Button>
          </div>
        </div>
      </SectionCard>

      {/* Plans */}
      <div id="available-plans">
        <h2 className="text-sm font-medium mb-3">Available plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {PLANS.map((plan) => {
            const isCurrent = plan.key === current.key;
            return (
              <div key={plan.key} className={cn("wt-surface p-5 flex flex-col", isCurrent && "ring-1 ring-primary")}>
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold">{plan.name}</h3>
                  {isCurrent && <Badge className="bg-primary/15 text-primary">Current</Badge>}
                </div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-2xl font-semibold tracking-tight">{formatCurrency(plan.price)}</span>
                  <span className="text-xs text-muted-foreground">/mo</span>
                </div>
                <p className="text-xs text-muted-foreground mt-2 min-h-[32px]">{plan.description}</p>
                <ul className="mt-4 space-y-2 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-foreground/90">
                      <Check className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <Button variant={isCurrent ? "outline" : "default"} size="sm" className="mt-5 w-full" disabled={isCurrent} onClick={() => toast({ title: "Contact support", description: `To ${plan.price > current.price ? "upgrade to" : "switch to"} ${plan.name}, please contact Base44 support.` })}>
                  {isCurrent ? "Current plan" : plan.price > current.price ? "Upgrade" : "Switch"}
                </Button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Usage + billing */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SectionCard title="Usage summary">
          <div className="space-y-3">
            {[
              { label: "Active users", used: 12, total: current.limits.users === Infinity ? 100 : current.limits.users },
              { label: "Work orders this month", used: 142, total: 500 },
              { label: "Storage", used: 4.2, total: 50, unit: "GB" },
            ].map((u) => (
              <div key={u.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">{u.label}</span>
                  <span className="font-medium">{u.used}{u.unit ? ` ${u.unit}` : ""} / {u.total === 100 && u.label === "Active users" && current.limits.users === Infinity ? "∞" : `${u.total}${u.unit ? ` ${u.unit}` : ""}`}</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${Math.min(100, (u.used / u.total) * 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Billing" actions={<Button variant="ghost" size="sm" className="h-7 gap-1" onClick={() => toast({ title: "Export started", description: "Your billing history export will be emailed to you." })}><Download className="w-3.5 h-3.5" /> Export</Button>}>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Billing contact</span>
              <span className="font-medium">daniel.reyes@meridianmech.com</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Payment method</span>
              <span className="text-muted-foreground italic">Not configured — contact Base44 support</span>
            </div>
            <div className="rounded-lg border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
              Invoice history will appear here once billing is connected (Stripe).
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}