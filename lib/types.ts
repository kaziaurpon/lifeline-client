export type BloodGroup =
  | "A+"
  | "A-"
  | "B+"
  | "B-"
  | "AB+"
  | "AB-"
  | "O+"
  | "O-";
export const groups: BloodGroup[] = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
];
export type Status = "pending" | "inprogress" | "done" | "canceled";
export type DonationRequest = {
  id: string;
  recipientName: string;
  district: string;
  upazila: string;
  hospital: string;
  address: string;
  bloodGroup: string;
  date: string;
  time: string;
  message: string;
  requesterName: string;
  requesterEmail: string;
  status: Status;
  donorName?: string;
  donorEmail?: string;
};
export type DemoRole = "donor" | "volunteer" | "admin";
export type DemoUser = {
  name: string;
  email: string;
  district: string;
  upazila: string;
  bloodGroup: string;
  role: DemoRole;
  status: "active" | "blocked";
  avatar?: string;
};

export type DemoFund = {
  id: string;
  name: string;
  amount: number;
  date: string;
};
