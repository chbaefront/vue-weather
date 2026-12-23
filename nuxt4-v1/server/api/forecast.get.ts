import { defineCachedEventHandler } from 'nitropack/runtime'

export default defineCachedEventHandler(async (event) => {
  const cfg = useRuntimeConfig()
  const { lat, lon } = getQuery<{
    lat: string;
    lon: string;
  }>(event)

  console.log(`forecast handler`,`lat: ${ lat }, lon: ${ lon }`)

  return $fetch(`${cfg.public.OPEN_WEATHER_API_URL}/forecast`, {
    query: {
      lat,
      lon,
      appid: cfg.public.OPEN_WEATHER_API_KEY }
  })


}, {
  maxAge: 300, // 초 단위 TTL, 5분
  staleMaxAge: 60, // swr 사용 시, 만료된 캐시를 최대 몇 초 까지 제공
  swr: true, // 만료 후 백그라운드 갱신(stale-while-revalidate)
  getKey: (event) => event.path
})