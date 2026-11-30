// Naver 쇼핑 검색 프록시 — 키는 서버(Vercel 환경변수)에만 있음
module.exports = async (req, res) => {
    const { query = '', start = '1', display = '12' } = req.query;
    const params = new URLSearchParams({ query, start, display });
    try {
        const r = await fetch(`https://openapi.naver.com/v1/search/shop.json?${params}`, {
            headers: {
                'X-Naver-Client-Id': process.env.NAVER_CLIENT_ID,
                'X-Naver-Client-Secret': process.env.NAVER_CLIENT_SECRET,
            },
        });
        res.status(r.status).json(await r.json());
    } catch (e) {
        res.status(500).json({ error: 'Naver API 호출 실패' });
    }
};
