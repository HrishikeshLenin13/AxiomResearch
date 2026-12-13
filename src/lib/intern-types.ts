export type MarketingRecruit = {
  name: string;
  email: string;
  joinDate: string;
  referredBy?: string;
};

export type MarketingIntern = {
  id: string;
  name: string;
  recruits: number;
  recruitsList: MarketingRecruit[];
  certificateIssued?: boolean;
  certificateApproved?: boolean;
  mentorPromoted?: boolean;
  roleOverride?: "mentor";
};
