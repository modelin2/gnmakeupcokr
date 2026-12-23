import { useEffect } from "react";
import { Link } from "wouter";

const SECTIONS: [string, string[]][] = [
  ["1. 수집하는 항목", [
    "레슨·모임 신청: 이름, 연락처, 이메일",
    "다음 모임 알림 신청: 이름, 연락처",
    "카드 번호는 결제대행사(토스페이먼츠) 결제창에서 입력하며 GN Makeup은 받지 않습니다.",
  ]],
  ["2. 쓰는 곳", ["신청 확인과 결제, 일정 안내와 변경, 환불 처리, 문의 답변에만 씁니다."]],
  ["3. 보관 기간", [
    "레슨·모임이 끝나고 환불 등 처리가 마무리되면 지웁니다.",
    "전자상거래법에 따라 계약과 결제 기록은 5년, 소비자 불만과 분쟁 처리 기록은 3년 동안 보관합니다.",
  ]],
  ["4. 처리를 맡기는 곳", [
    "토스페이먼츠(카드결제), 주식회사 레코딩카페(신청·결제 접수와 안내), Vercel(홈페이지 운영), Supabase(신청 기록 보관), Resend(이메일 발송), 타스온(문자 발송)",
    "그 밖의 곳에는 법에 따른 요청이 있을 때를 빼고 제공하지 않습니다.",
  ]],
  ["5. 신청하신 분의 권리", [
    "언제든지 본인 정보를 보거나 고치거나 지워 달라고 요청할 수 있습니다. GN Makeup 샵 홈페이지(www.gnmakeup.com)에 있는 전화번호로 연락해 주세요.",
    "동의하지 않으셔도 되지만, 그 경우 레슨·모임을 신청할 수 없습니다.",
  ]],
  ["6. 쿠키와 방문 통계", ["방문자 수와 많이 본 화면을 알기 위해 구글 애널리틱스 쿠키를 씁니다. 이름과 연락처는 구글로 보내지 않으며, 브라우저 설정에서 쿠키를 막을 수 있습니다."]],
  ["7. 도움 받을 수 있는 곳", ["개인정보침해신고센터: 국번 없이 118 (privacy.kisa.or.kr)"]],
];

export default function PrivacyPage() {
  useEffect(() => { document.title = "개인정보처리방침 | GN Makeup"; window.scrollTo(0, 0); }, []);
  return (
    <main className="container mx-auto max-w-2xl px-5 py-16 break-keep">
      <Link href="/" className="text-sm text-muted-foreground underline underline-offset-4">홈으로</Link>
      <h1 className="text-3xl font-medium mt-6 mb-2">개인정보처리방침</h1>
      <p className="text-sm text-muted-foreground">시행일 2026년 12월 23일</p>
      {SECTIONS.map(([h, items]) => (
        <section key={h}>
          <h2 className="text-lg font-medium mt-10 mb-2">{h}</h2>
          {items.map((x) => <p key={x} className="leading-relaxed mb-2">{x}</p>)}
        </section>
      ))}
    </main>
  );
}
