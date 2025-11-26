import type { DocumentCategory } from "@prisma/client";

export type PackTemplateRequirement = {
  label: string;
  category: DocumentCategory;
  requiredCount?: number;
  isOptional?: boolean;
  priority?: number;
  maxAgeDays?: number;
};

export type PackTemplate = {
  key: string;
  name: string;
  description: string;
  defaultPurpose?: string;
  requirements: PackTemplateRequirement[];
};

export const PACK_TEMPLATES: PackTemplate[] = [
  {
    key: "canada_study_visa",
    name: "Canada Study Visa",
    description: "For Nigerian students applying to Canadian schools.",
    defaultPurpose: "Canada study permit application",
    requirements: [
      {
        label: "International passport (bio page)",
        category: "IDENTITY_DOCUMENT",
        priority: 2,
      },
      {
        label: "Admission / offer letter",
        category: "SCHOOL_CERTIFICATE",
        priority: 2,
      },
      {
        label: "Upfront tuition payment receipt",
        category: "RECEIPT",
        priority: 1,
      },
      {
        label: "Proof of funds – main account (6 months)",
        category: "BANK_STATEMENT",
        priority: 2,
        maxAgeDays: 30,
      },
      {
        label: "Sponsor letter / affidavit of support",
        category: "EMPLOYMENT_LETTER",
        isOptional: true,
        priority: 1,
      },
      {
        label: "Previous degrees / certificates",
        category: "SCHOOL_CERTIFICATE",
        requiredCount: 2,
        isOptional: true,
        priority: 0,
      },
    ],
  },
  {
    key: "ghana_tourist_visa",
    name: "Ghana Tourist Visa",
    description: "Short visits to Ghana for tourism.",
    defaultPurpose: "Ghana tourist visa application",
    requirements: [
      {
        label: "International passport (bio page)",
        category: "IDENTITY_DOCUMENT",
        priority: 2,
      },
      {
        label: "Return flight reservation",
        category: "RECEIPT",
        isOptional: false,
        priority: 1,
      },
      {
        label: "Hotel booking or invitation letter",
        category: "REFERENCE_LETTER",
        isOptional: false,
        priority: 1,
      },
      {
        label: "Bank statement (3 months)",
        category: "BANK_STATEMENT",
        priority: 2,
        maxAgeDays: 30,
      },
      {
        label: "Yellow fever vaccination card",
        category: "OTHER",
        isOptional: false,
        priority: 1,
      },
    ],
  },
  {
    key: "south_africa_work_visa",
    name: "South Africa Work Visa",
    description: "For job offers in South Africa.",
    defaultPurpose: "South Africa work visa application",
    requirements: [
      {
        label: "International passport (bio page)",
        category: "IDENTITY_DOCUMENT",
        priority: 2,
      },
      {
        label: "Work contract / offer letter",
        category: "EMPLOYMENT_LETTER",
        priority: 2,
      },
      {
        label: "Police clearance certificate",
        category: "OTHER",
        priority: 1,
      },
      {
        label: "Degree certificate / qualification",
        category: "SCHOOL_CERTIFICATE",
        priority: 1,
      },
      {
        label: "Bank statement (3–6 months)",
        category: "BANK_STATEMENT",
        priority: 2,
        maxAgeDays: 30,
      },
      {
        label: "Proof of accommodation in South Africa",
        category: "UTILITY_BILL",
        isOptional: true,
      },
    ],
  },
  {
    key: "uk_skilled_worker",
    name: "UK Skilled Worker Visa",
    description: "For job offers under the UK Skilled Worker route.",
    defaultPurpose: "UK Skilled Worker visa application",
    requirements: [
      {
        label: "International passport (bio page)",
        category: "IDENTITY_DOCUMENT",
        priority: 2,
      },
      {
        label: "Certificate of Sponsorship (CoS)",
        category: "EMPLOYMENT_LETTER",
        priority: 2,
      },
      {
        label: "Employment offer letter",
        category: "EMPLOYMENT_LETTER",
        priority: 1,
      },
      {
        label: "Proof of funds / maintenance",
        category: "BANK_STATEMENT",
        requiredCount: 1,
        priority: 2,
        maxAgeDays: 30,
      },
      {
        label: "Degree certificate / qualification",
        category: "SCHOOL_CERTIFICATE",
        isOptional: true,
        priority: 0,
      },
      {
        label: "Previous payslips (last 3 months)",
        category: "PAYSLIP",
        requiredCount: 3,
        isOptional: true,
        priority: 1,
      },
    ],
  },
  {
    key: "lagos_apartment_rental",
    name: "Apartment Rental (Lagos)",
    description:
      "Typical documents landlords and agents request for a first apartment in Lagos.",
    defaultPurpose: "Apartment rental application in Lagos",
    requirements: [
      {
        label: "Valid ID (international passport, NIN, or driver’s licence)",
        category: "IDENTITY_DOCUMENT",
        priority: 2,
      },
      {
        label: "Recent passport photograph",
        category: "IDENTITY_DOCUMENT",
        isOptional: true,
      },
      {
        label: "Employment letter / work ID",
        category: "EMPLOYMENT_LETTER",
        priority: 1,
      },
      {
        label: "Recent payslips (last 3 months)",
        category: "PAYSLIP",
        requiredCount: 3,
        priority: 2,
      },
      {
        label: "Bank statement (3–6 months)",
        category: "BANK_STATEMENT",
        priority: 2,
        maxAgeDays: 30,
      },
      {
        label: "Utility bill with current address",
        category: "UTILITY_BILL",
        priority: 2,
        maxAgeDays: 60,
      },
      {
        label: "Guarantor’s letter and ID",
        category: "REFERENCE_LETTER",
        requiredCount: 1,
        isOptional: true,
        priority: 1,
      },
    ],
  },
];
