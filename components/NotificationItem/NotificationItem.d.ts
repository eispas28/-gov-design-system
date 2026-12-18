import * as React from "react";

/** NotificationItem — a notification row for a bell/inbox panel. */
export interface NotificationItemProps {
  title: React.ReactNode;
  body?: React.ReactNode;
  time?: React.ReactNode;
  type?: "info" | "success" | "warning" | "order";
  avatar?: React.ReactNode;
  unread?: boolean;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
}
export declare function NotificationItem(props: NotificationItemProps): JSX.Element;
