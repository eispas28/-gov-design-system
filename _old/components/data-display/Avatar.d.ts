import * as React from "react";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

/** Avatar — circular image with initials fallback + status dot. */
export interface AvatarProps {
  name?: string;
  src?: string;
  size?: AvatarSize | number;
  status?: "online" | "busy" | "away" | "offline";
  square?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Avatar(props: AvatarProps): JSX.Element;

/** AvatarGroup — overlapping stack with +N overflow. */
export interface AvatarGroupProps {
  avatars: AvatarProps[];
  max?: number;
  size?: AvatarSize;
  className?: string;
  style?: React.CSSProperties;
}
export declare function AvatarGroup(props: AvatarGroupProps): JSX.Element;
