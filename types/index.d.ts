import type { ReactNode, FC } from 'react';

export type TID = string | number;

export interface IUser {
  id: TID;
  name?: string;
  avatar?: string;
  color?: string;
}

export interface IComment {
  id?: TID;
  content: string;
  author?: IUser;
  user?: TID;
  date?: Date;
  format?: 'text' | 'markdown' | FormatComponent;
}

export interface IChange {
  action: 'add' | 'update' | 'delete';
  id?: TID;
  comment?: IComment;
  value: IComment[];
  originalValue: IComment[] | TID;
}

// onChange can return fields to merge into the added comment
// (e.g. the id assigned by a backend), or a promise of them
export type TChangeResult = void | Partial<IComment> | Promise<unknown>;

export type FormatComponent = FC<{
  content: string;
}>;

export type RenderComponent = FC<{
  owned?: TID | null;
  edit?: TID | null;
  author: IUser;
  date: Date;
  children?: ReactNode;
}>;

export declare const Comments: FC<{
  onData?: (value: TID) => Promise<IComment[]> | IComment[];
  onChange?: (ev: IChange) => TChangeResult;
  value?: IComment[] | TID;
  readonly?: boolean;
  render?: 'bubbles' | 'flow' | RenderComponent;
  format?: 'text' | 'markdown' | FormatComponent;
  users?: IUser[];
  activeUser?: TID | IUser;
  focus?: boolean;
}>;

export declare const Willow: FC<{
  fonts?: boolean;
  children?: ReactNode;
}>;

export declare const WillowDark: FC<{
  fonts?: boolean;
  children?: ReactNode;
}>;
