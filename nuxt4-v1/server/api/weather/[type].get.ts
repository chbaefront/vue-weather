import { cachedEventHandler } from 'nitropack/runtime'

// 서버 캐시
export default cachedEventHandler(async (event) => {
    const cfg = useRuntimeConfig()
    const { type } = event.context.params! // weather
    const { lat, lon } = getQuery(event)

    console.log(`weather handler`,`type: ${ type }, lat: ${ lat }, lon: ${ lon }`)

    // setResponseHeader(event, 'Cache-Control', 'public, max-age=300, s-maxage=300, stale-while-revalidate=300')

    return $fetch(`${cfg.public.OPEN_WEATHER_API_URL}/${type}`, {
        query: { lat, lon, appid: cfg.public.OPEN_WEATHER_API_KEY }
    })
}, {
    maxAge: 300, // 초 단위 TTL, 5분
    staleMaxAge: 60, // swr 사용 시, 만료된 캐시를 최대 몇 초 까지 제공
    swr: true, // 만료 후 백그라운드 갱신(stale-while-revalidate)
    getKey: (event) => event.path
})