export type NoticeRole = 'admin' | 'instructor' | 'student' | 'parent';

export interface INotice {
  title: string;
  body: string;
  targetRoles: NoticeRole[];
  cohortId?: string;
  authorId: string;
  isPinned: boolean;
  status: 'draft' | 'published';
}

export interface ActorContext {
  userId: string;
  role: NoticeRole;
  cohortIds: string[];
}