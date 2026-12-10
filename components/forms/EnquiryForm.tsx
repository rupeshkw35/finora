"use client";
import { useState, type FormEvent } from "react";
import { services, site } from "@/data";
import type { FormDataContent } from "@/data/type";
import { Icon } from "@/components/ui/Icon";
import {
  buttonBase,
  buttonPrimary,
  eyebrow,
  field,
  fieldLabel,
  formPanel,
  selectWrap,
} from "@/components/ui/styles";

export function EnquiryForm({
  data,
  detailed = false,
}: {
  data: FormDataContent;
  detailed?: boolean;
}) {
  const [emailDraft, setEmailDraft] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body = [
      `Name: ${form.get("name")}`,
      `Email: ${form.get("email")}`,
      `Phone: ${form.get("phone")}`,
      `Service: ${form.get("service")}`,
      detailed ? `Experience: ${form.get("experience")}` : "",
      `\nMessage:\n${form.get("message")}`,
    ]
      .filter(Boolean)
      .join("\n");
    setEmailDraft(
      `mailto:${site.email}?subject=${encodeURIComponent(`Finora enquiry: ${form.get("service")}`)}&body=${encodeURIComponent(body)}`,
    );
  }
  return (
    <form className={formPanel} onSubmit={submit}>
      <p className={`${eyebrow} mb-5 text-[9px] max-[540px]:text-[8px]`}>
        <span className="h-px w-[22px] bg-current" />
        Let’s Start a Conversation
      </p>
      <h3 className="text-[31px] leading-[1.13] font-semibold tracking-[-0.025em] max-[540px]:text-[28px]">
        {data.title}
      </h3>
      <p className="mt-4 mb-[30px] text-sm leading-[1.85] text-muted max-[540px]:mb-[25px]">
        {data.description}
      </p>
      <div
        data-form-grid
        className="grid grid-cols-2 gap-x-5 gap-y-[23px] max-[1000px]:grid-cols-1 max-[800px]:grid-cols-2 max-[540px]:grid-cols-1 max-[540px]:gap-[21px]"
      >
        <label className={fieldLabel}>
          {data.nameLabel}
          <span className="text-[#a5b8d3]"> *</span>
          <input
            className={field}
            name="name"
            autoComplete="name"
            placeholder="Your full name"
            required
            maxLength={100}
          />
        </label>
        <label className={fieldLabel}>
          {data.phoneLabel}
          <span className="text-[#a5b8d3]"> *</span>
          <input
            className={field}
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            required
            pattern="[+0-9\s\(\)\-]{7,20}"
            title="Enter a phone number with 7–20 digits and optional spaces, +, parentheses or hyphens."
          />
        </label>
        <label className={fieldLabel}>
          {data.emailLabel}
          <span className="text-[#a5b8d3]"> *</span>
          <input
            className={field}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            maxLength={200}
          />
        </label>
        <label className={fieldLabel}>
          {data.serviceLabel}
          <span className="text-[#a5b8d3]"> *</span>
          <span className={selectWrap}>
            <select
              className={`${field} appearance-none pr-[34px]`}
              name="service"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Choose a service
              </option>
              {services.items.map((service) => (
                <option key={service.slug}>{service.title}</option>
              ))}
            </select>
          </span>
        </label>
        {detailed && (
          <label className={`${fieldLabel} col-span-full`}>
            {data.investmentLabel}
            <span className="text-[#a5b8d3]"> *</span>
            <span className={selectWrap}>
              <select
                className={`${field} appearance-none pr-[34px]`}
                name="experience"
                required
                defaultValue=""
              >
                <option value="" disabled>
                  Select your experience
                </option>
                {data.investmentTypes.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </span>
          </label>
        )}
        <label className={`${fieldLabel} col-span-full`}>
          {data.messageLabel}
          <span className="text-[#a5b8d3]"> *</span>
          <textarea
            className={`${field} min-h-[135px] resize-y`}
            name="message"
            required
            rows={4}
            maxLength={2500}
            placeholder={data.messagePlaceholder}
          />
        </label>
      </div>
      <label className="my-6 flex cursor-pointer items-start gap-2.5 text-[11px] font-normal text-[#7b8da5] max-[540px]:leading-[1.8]">
        <input
          className="mt-[3px] size-[15px] shrink-0 accent-brand"
          type="checkbox"
          required
        />
        {data.consent}
      </label>
      <button className={`${buttonBase} ${buttonPrimary} w-full`} type="submit">
        {data.submitLabel}
      </button>
      <p className="mt-[21px] flex items-start gap-2.5 text-[11px] leading-[1.8] text-[#95a3b6] max-[540px]:text-[10px]">
        <Icon name="mail" className="mt-[3px] size-[15px]" />
        {data.emailNote}
      </p>
      {emailDraft && (
        <div
          role="status"
          className="mt-[25px] flex gap-[13px] rounded-[9px] border border-[#c5dfd1] bg-[#f1f8f4] p-5 text-[#346d53]"
        >
          <Icon name="check" />
          <div>
            <strong className="text-sm">{data.readyTitle}</strong>
            <p className="my-[9px] text-xs text-[#658573]">
              {data.readyDescription}
            </p>
            <a
              className="text-[13px] font-semibold underline"
              href={emailDraft}
            >
              Open Email Draft
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
