// Kakao 도서 검색 프록시 — 키는 서버(Vercel 환경변수)에만 있음
module.exports = async (req, res) => {
    const { query = '', page = '1', size = '12' } = req.query;
    const params = new URLSearchParams({ target: 'title', query, page, size });
    try {
        const r = await fetch(`https://dapi.kakao.com/v3/search/book?${params}`, {
            headers: { Authorization: `KakaoAK ${process.env.KAKAO_REST_KEY}` },
        });
        res.status(r.status).json(await r.json());
    } catch (e) {
        res.status(500).json({ error: 'Kakao API 호출 실패' });
    }
};
