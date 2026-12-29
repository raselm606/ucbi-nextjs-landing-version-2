import { getCoinDeskNews } from "@/lib/coindesk/coindesk";
import StakingBlogs from "./StakingBlogs";

export default async function StakingBlogsFeed() {
  const articles = await getCoinDeskNews();
  return <StakingBlogs articles={articles} />;
}
