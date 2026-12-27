import { FormDropdown } from "@/components/ui/form-dropdown";
import { PasswordInput } from "@/components/ui/password-input";
import type { OrganizationChoice } from "@/types/auth";

export function LoginFields({
  organizations,
  onCredentialsChange,
}: {
  organizations: OrganizationChoice["organizations"];
  onCredentialsChange: () => void;
}) {
  return (
    <>
      <label>
        Email address
        <input
          name="email"
          type="email"
          required
          maxLength={254}
          placeholder="you@company.com"
          autoComplete="username"
          onChange={onCredentialsChange}
        />
      </label>
      <label>
        Password
        <PasswordInput
          name="password"
          required
          minLength={1}
          maxLength={128}
          placeholder="Your password"
          autoComplete="current-password"
          onChange={onCredentialsChange}
        />
      </label>
      {organizations[0] && (
        <label>
          Organization
          <FormDropdown
            name="organizationSlug"
            label="Organization"
            defaultValue={organizations[0].slug}
            options={organizations.map(({ name, slug }) => ({
              value: slug,
              label: name,
              detail: slug,
            }))}
          />
          <span className="field-hint">
            This email belongs to more than one organization. Choose one to continue.
          </span>
        </label>
      )}
    </>
  );
}
