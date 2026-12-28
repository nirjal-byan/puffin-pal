import { DatePicker } from "@/components/ui/date-picker";
import { Dropdown } from "@/components/ui/dropdown";
import { FormModal } from "@/components/ui/form-modal";
import type { SalaryComponent, SalaryFormValues } from "../types/employee.types";

export function SalaryFormModal({
  values,
  currency,
  isSaving,
  onChange,
  onSubmit,
  onClose,
}: {
  values: SalaryFormValues;
  currency: string;
  isSaving: boolean;
  onChange: (values: SalaryFormValues) => void;
  onSubmit: () => void;
  onClose: () => void;
}) {
  const updateComponent = (index: number, change: Partial<SalaryComponent>) =>
    onChange({
      ...values,
      components: values.components.map((item, itemIndex) =>
        itemIndex === index ? { ...item, ...change } : item,
      ),
    });
  return (
    <FormModal title="Add salary structure" badge="Confidential" onClose={onClose}>
      <form
        className="employee-form workforce-form"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <section className="workforce-form-section">
          <div className="workforce-form-section-heading">
            <span>Compensation</span>
            <small>Pay basis and frequency</small>
          </div>
          <div className="workforce-form-grid">
            <label>
              <span className="form-field-label">
                <span>Compensation</span>
              </span>
              <Dropdown
                name="salary-compensation-type"
                label="Compensation type"
                searchable={false}
                value={values.compensationType}
                onChange={(compensationType) =>
                  onChange({
                    ...values,
                    compensationType: compensationType as SalaryFormValues["compensationType"],
                  })
                }
                options={[
                  { value: "FIXED_SALARY", label: "Fixed salary" },
                  { value: "HOURLY", label: "Hourly" },
                ]}
              />
            </label>
            <label>
              <span className="form-field-label">
                <span>Base amount ({currency})</span>
                <small>Required</small>
              </span>
              <input
                required
                inputMode="decimal"
                value={values.baseAmount}
                onChange={(event) => onChange({ ...values, baseAmount: event.target.value })}
              />
            </label>
            <label>
              <span className="form-field-label">
                <span>Pay frequency</span>
              </span>
              <Dropdown
                name="salary-pay-frequency"
                label="Pay frequency"
                searchable={false}
                value={values.payFrequency}
                onChange={(payFrequency) =>
                  onChange({
                    ...values,
                    payFrequency: payFrequency as SalaryFormValues["payFrequency"],
                  })
                }
                options={[
                  { value: "MONTHLY", label: "Monthly" },
                  { value: "BIWEEKLY", label: "Biweekly" },
                  { value: "WEEKLY", label: "Weekly" },
                ]}
              />
            </label>
          </div>
        </section>
        <section className="workforce-form-section">
          <div className="workforce-form-section-heading">
            <span>Effective period</span>
            <small>When this salary applies</small>
          </div>
          <div className="workforce-form-grid">
            <label>
              <span className="form-field-label">
                <span>Effective from</span>
                <small>Required</small>
              </span>
              <DatePicker
                value={values.effectiveFrom}
                onChange={(effectiveFrom) => onChange({ ...values, effectiveFrom })}
                ariaLabel="Salary effective from date"
              />
            </label>
            <label>
              <span className="form-field-label">
                <span>Effective to</span>
                <small>Optional</small>
              </span>
              <DatePicker
                value={values.effectiveTo}
                onChange={(effectiveTo) => onChange({ ...values, effectiveTo })}
                min={values.effectiveFrom || undefined}
                ariaLabel="Salary effective to date"
              />
            </label>
          </div>
          <label>
            <span className="form-field-label">
              <span>Notes</span>
              <small>Optional</small>
            </span>
            <textarea
              rows={2}
              value={values.notes}
              onChange={(event) => onChange({ ...values, notes: event.target.value })}
            />
          </label>
        </section>
        <section className="workforce-form-section">
          <div className="workforce-form-section-heading">
            <span>Allowances and deductions</span>
            <small>Optional</small>
          </div>
          {values.components.map((component, index) => (
            <div className="salary-component" key={index}>
              <input
                required
                placeholder="Component name"
                value={component.name}
                onChange={(event) => updateComponent(index, { name: event.target.value })}
              />
              <Dropdown
                name={`salary-component-${index}-type`}
                label={`Component ${index + 1} type`}
                searchable={false}
                value={component.type}
                onChange={(type) =>
                  updateComponent(index, { type: type as "EARNING" | "DEDUCTION" })
                }
                options={[
                  { value: "EARNING", label: "Earning" },
                  { value: "DEDUCTION", label: "Deduction" },
                ]}
              />
              <Dropdown
                name={`salary-component-${index}-statutory`}
                label={`Component ${index + 1} tax treatment`}
                searchable={false}
                value={component.statutoryClass}
                onChange={(statutoryClass) =>
                  updateComponent(index, {
                    statutoryClass: statutoryClass as SalaryComponent["statutoryClass"],
                  })
                }
                options={
                  component.type === "EARNING"
                    ? [
                        { value: "TAXABLE_EARNING", label: "Taxable earning" },
                        { value: "NON_TAXABLE_EARNING", label: "Non-taxable earning" },
                      ]
                    : [
                        { value: "PRE_TAX_DEDUCTION", label: "Pre-tax deduction" },
                        { value: "POST_TAX_DEDUCTION", label: "Post-tax deduction" },
                      ]
                }
              />
              <input
                required
                inputMode="decimal"
                placeholder="0.00"
                value={component.amount}
                onChange={(event) => updateComponent(index, { amount: event.target.value })}
              />
              <button
                type="button"
                className="text-button"
                onClick={() =>
                  onChange({
                    ...values,
                    components: values.components.filter((_, itemIndex) => itemIndex !== index),
                  })
                }
              >
                Remove
              </button>
            </div>
          ))}
          <button
            type="button"
            className="button secondary compact"
            onClick={() =>
              onChange({
                ...values,
                components: [
                  ...values.components,
                  { name: "", type: "EARNING", amount: "", statutoryClass: "TAXABLE_EARNING" },
                ],
              })
            }
          >
            + Component
          </button>
        </section>
        <div className="workforce-form-actions">
          <button type="button" className="button secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="button primary" disabled={isSaving}>
            {isSaving ? "Saving…" : "Add salary"}
          </button>
        </div>
      </form>
    </FormModal>
  );
}
