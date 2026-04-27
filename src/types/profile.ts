export type Profile = {
  id: string;
  name: string;
  designation: string;
  company: string;
  shortBio: string;
  about: string;
  tags: string[];
  initials: string;
  avatarColor: string;
  online?: boolean;
};