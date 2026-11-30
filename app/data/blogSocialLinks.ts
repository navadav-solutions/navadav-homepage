import { getAssetPath } from "../utils/assets";

export interface BlogSocialLink {
  id: number;
  title: string;
  link: string;
  icon: string;
}

export const blogSocialLinks: BlogSocialLink[] = [
  {
    id: 1,
    title: "LinkedIn",
    link: "https://www.linkedin.com/company/navadav/",
    icon: getAssetPath("/icons/social/blog-linkedin.svg"),
  },
];

