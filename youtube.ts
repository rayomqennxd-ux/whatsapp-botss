import * as yt from "youtube-search-api"

export async function searchYouTube(query: string) {
  const res = await yt.GetListByKeyword(query, false, 5)
  return res.items.filter(v => v.type === "video")
}