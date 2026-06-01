// types/index.ts — All shared TypeScript interfaces for the project

// Interface for navigation menu links
export interface NavLink {
  label: string;
  href: string;
}

// Each service card (icon, title, description)
export interface Service {
  icon: string;
  title: string;
  description: string;
}

// Interface for doctor profiles
export interface Doctor {
  initials: string;
  name: string;
  specialty: string;
  experience: string;
  color: string;
}

// Address, phone, hours in Contact section
export interface ContactInfo {
  icon: string;
  label: string;
  value: string;
}

// All the form fields
export interface AppointmentForm {
  name: string;
  phone: string;
  email: string;
  service: string;
  datetime: string;
  notes: string;
}

// Validation errors for the form
export interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
}
