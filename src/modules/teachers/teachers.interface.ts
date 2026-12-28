export type TeacherGender = "MALE" | "FEMALE" | "OTHER";

export type TeacherAvailability = "AVAILABLE" | "ON_LEAVE" | "UNAVAILABLE";

export interface ITeacherAddress {
  city: string;
  country: string;
}

export interface ITeacherEducation {
  degree: string;
  institution: string;
  year: number;
}

export interface ITeacherSocialLinks {
  linkedin?: string;
  facebook?: string;
  github?: string;
  instagram?: string;
}

export interface ITeacher {
  employeeId: string;
  name: string;
  slug: string;
  image: string;
  designation: string;
  department: string;
  qualification: string;
  expertise: string[];
  subjects: string[];
  experience: number;
  joiningDate: Date | string;
  email: string;
  phone: string;
  gender: TeacherGender;
  dateOfBirth: Date | string;
  address: ITeacherAddress;
  bio: string;
  education: ITeacherEducation[];
  teachingPhilosophy: string;
  socialLinks?: ITeacherSocialLinks;
  rating: number;
  totalStudents: number;
  totalCourses: number;
  availability: TeacherAvailability;
  isFeatured: boolean;
  isActive: boolean;
}

export type CreateTeacherInput = Omit<
  ITeacher,
  "rating" | "totalStudents" | "totalCourses"
> &
  Partial<Pick<ITeacher, "rating" | "totalStudents" | "totalCourses">>;

export type UpdateTeacherInput = Partial<ITeacher>;
