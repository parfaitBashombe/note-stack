export enum WriterRequestStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected'
}

export interface WriterRequest {
  id: string;
  user_id: string;
  request_message: string;
  status: WriterRequestStatus;
  admin_feedback: string | null;
  reviewed_by: string | null;
  reviewed_at: Date | null;
  created_at: Date;
}

export interface WriterRequestPayload {
  request_message: string;
}
