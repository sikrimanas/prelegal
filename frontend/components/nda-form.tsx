"use client";

import { NDAFormData } from "@/lib/nda-template";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface NDAFormProps {
  data: NDAFormData;
  onChange: (updated: Partial<NDAFormData>) => void;
}

function FormSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-slate-700 uppercase tracking-wide text-xs">
          {title}
        </CardTitle>
      </CardHeader>
      <Separator />
      <CardContent className="pt-4 space-y-4">{children}</CardContent>
    </Card>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-slate-700">{label}</Label>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      {children}
    </div>
  );
}

export function NDAForm({ data, onChange }: NDAFormProps) {
  return (
    <div className="space-y-4">
      {/* Agreement Details */}
      <FormSection title="Agreement Details">
        <Field
          label="Purpose"
          hint="How Confidential Information may be used"
        >
          <Textarea
            rows={3}
            value={data.purpose}
            onChange={(e) => onChange({ purpose: e.target.value })}
            placeholder="Evaluating whether to enter into a business relationship with the other party."
          />
        </Field>

        <Field label="Effective Date">
          <Input
            type="date"
            value={data.effectiveDate}
            onChange={(e) => onChange({ effectiveDate: e.target.value })}
          />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Governing Law" hint="State">
            <Input
              value={data.governingLawState}
              onChange={(e) => onChange({ governingLawState: e.target.value })}
              placeholder="e.g. California"
            />
          </Field>
          <Field label="Jurisdiction" hint="City/county and state">
            <Input
              value={data.jurisdiction}
              onChange={(e) => onChange({ jurisdiction: e.target.value })}
              placeholder="e.g. Santa Clara County, CA"
            />
          </Field>
        </div>
      </FormSection>

      {/* Term & Duration */}
      <FormSection title="Term & Duration">
        <Field label="MNDA Term" hint="The length of this MNDA">
          <RadioGroup
            value={data.mndaTermType}
            onValueChange={(v) =>
              onChange({ mndaTermType: v as NDAFormData["mndaTermType"] })
            }
            className="gap-2"
          >
            <div className="flex items-center gap-3">
              <RadioGroupItem value="expires" id="mnda-expires" />
              <Label htmlFor="mnda-expires" className="flex items-center gap-2 font-normal cursor-pointer">
                Expires after
                <Input
                  type="number"
                  min="1"
                  className="w-16 h-7 text-center px-1"
                  value={data.mndaTermYears}
                  onChange={(e) => onChange({ mndaTermYears: e.target.value })}
                  onClick={() => onChange({ mndaTermType: "expires" })}
                />
                year(s) from Effective Date
              </Label>
            </div>
            <div className="flex items-center gap-3">
              <RadioGroupItem value="continuous" id="mnda-continuous" />
              <Label htmlFor="mnda-continuous" className="font-normal cursor-pointer">
                Continues until terminated
              </Label>
            </div>
          </RadioGroup>
        </Field>

        <Field
          label="Term of Confidentiality"
          hint="How long Confidential Information is protected"
        >
          <RadioGroup
            value={data.confidentialityTermType}
            onValueChange={(v) =>
              onChange({
                confidentialityTermType: v as NDAFormData["confidentialityTermType"],
              })
            }
            className="gap-2"
          >
            <div className="flex items-center gap-3">
              <RadioGroupItem value="years" id="conf-years" />
              <Label htmlFor="conf-years" className="flex items-center gap-2 font-normal cursor-pointer">
                <Input
                  type="number"
                  min="1"
                  className="w-16 h-7 text-center px-1"
                  value={data.confidentialityTermYears}
                  onChange={(e) =>
                    onChange({ confidentialityTermYears: e.target.value })
                  }
                  onClick={() => onChange({ confidentialityTermType: "years" })}
                />
                year(s) from Effective Date
              </Label>
            </div>
            <div className="flex items-center gap-3">
              <RadioGroupItem value="perpetuity" id="conf-perpetuity" />
              <Label htmlFor="conf-perpetuity" className="font-normal cursor-pointer">
                In perpetuity
              </Label>
            </div>
          </RadioGroup>
        </Field>
      </FormSection>

      {/* Party 1 */}
      <FormSection title="Party 1">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Print Name">
            <Input
              value={data.party1Name}
              onChange={(e) => onChange({ party1Name: e.target.value })}
              placeholder="Full name"
            />
          </Field>
          <Field label="Title">
            <Input
              value={data.party1Title}
              onChange={(e) => onChange({ party1Title: e.target.value })}
              placeholder="Job title"
            />
          </Field>
        </div>
        <Field label="Company">
          <Input
            value={data.party1Company}
            onChange={(e) => onChange({ party1Company: e.target.value })}
            placeholder="Company name"
          />
        </Field>
        <Field label="Notice Address" hint="Email or postal address">
          <Input
            value={data.party1Address}
            onChange={(e) => onChange({ party1Address: e.target.value })}
            placeholder="email@company.com or postal address"
          />
        </Field>
      </FormSection>

      {/* Party 2 */}
      <FormSection title="Party 2">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Print Name">
            <Input
              value={data.party2Name}
              onChange={(e) => onChange({ party2Name: e.target.value })}
              placeholder="Full name"
            />
          </Field>
          <Field label="Title">
            <Input
              value={data.party2Title}
              onChange={(e) => onChange({ party2Title: e.target.value })}
              placeholder="Job title"
            />
          </Field>
        </div>
        <Field label="Company">
          <Input
            value={data.party2Company}
            onChange={(e) => onChange({ party2Company: e.target.value })}
            placeholder="Company name"
          />
        </Field>
        <Field label="Notice Address" hint="Email or postal address">
          <Input
            value={data.party2Address}
            onChange={(e) => onChange({ party2Address: e.target.value })}
            placeholder="email@company.com or postal address"
          />
        </Field>
      </FormSection>

      {/* Modifications */}
      <FormSection title="MNDA Modifications (Optional)">
        <Field
          label="Modifications to Standard Terms"
          hint="Leave blank if no modifications are needed"
        >
          <Textarea
            rows={4}
            value={data.modifications}
            onChange={(e) => onChange({ modifications: e.target.value })}
            placeholder="List any modifications to the standard terms here..."
          />
        </Field>
      </FormSection>
    </div>
  );
}
