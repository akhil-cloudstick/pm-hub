export interface Attachment {
  type: 'image' | 'video' | 'link' | 'document';
  name: string;
  url?: string;
}
