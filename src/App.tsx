import React from 'react';
import { Calendar, MapPin, Users, Laptop, CreditCard, AlertTriangle, ShieldCheck } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-3xl mx-auto space-y-8">
        
        <div className="text-center space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">스터디카페/독서실 운영자 모임 안내</h1>
          <p className="text-slate-500 text-lg">2026년 제3회 정기 모임 및 정회원 가입 안내</p>
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg shadow-sm">
          <div className="flex">
            <div className="flex-shrink-0">
              <AlertTriangle className="h-5 w-5 text-yellow-400" aria-hidden="true" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">입금 계좌 주의사항</h3>
              <div className="mt-2 text-sm text-yellow-700">
                <p>
                  <strong>정모 참가비 계좌</strong>와 <strong>정회원비 계좌</strong>가 다릅니다. 입금 전 반드시 계좌번호와 예금주를 확인해 주세요!
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-lg rounded-2xl border border-slate-100">
          <div className="px-6 py-5 border-b border-slate-100 bg-indigo-50/50">
            <h2 className="text-xl leading-6 font-bold text-indigo-900 flex items-center gap-2">
              <Users className="w-6 h-6 text-indigo-600" />
              2026년 제3회 정모 안내
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-indigo-600 font-medium">30명 선착순 마감, 서둘러 주세요!</p>
          </div>
          <div className="px-6 py-5">
            <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-slate-500 flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> 일시
                </dt>
                <dd className="mt-1 text-sm text-slate-900">2026년 8월 17일 (월) 대체공휴일<br/>오전 11시 ~ 종료 자율</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-slate-500 flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> 장소
                </dt>
                <dd className="mt-1 text-sm text-slate-900">여주 삼공님 분식집<br/><span className="text-slate-500 text-xs">여주시 산북면 상품로 69 (주차공간 충분)</span></dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-slate-500 flex items-center gap-2">
                  <Laptop className="w-4 h-4" /> 준비물 및 인원
                </dt>
                <dd className="mt-1 text-sm text-slate-900">노트북 지참 필수<br/>총 30명 한정 (진행: 쑥곰님)</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-slate-500 flex items-center gap-2">
                  <CreditCard className="w-4 h-4" /> 참가비
                </dt>
                <dd className="mt-1 text-sm text-slate-900">
                  <span className="font-semibold text-indigo-600">정회원 20,000원</span><br/>
                  미회원 50,000원
                </dd>
              </div>
            </dl>
          </div>
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100">
            <div className="text-sm font-medium text-slate-700">정모 참가비 입금 계좌</div>
            <div className="mt-1 text-lg font-bold text-slate-900 tracking-wide bg-white p-3 rounded border border-slate-200 flex justify-between items-center">
              <span>카카오뱅크 3333-17-8797564</span>
              <span className="text-sm font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded">예금주: 김영진</span>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-lg rounded-2xl border border-slate-100">
          <div className="px-6 py-5 border-b border-slate-100 bg-emerald-50/50">
            <h2 className="text-xl leading-6 font-bold text-emerald-900 flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-emerald-600" />
              정회원 가입 및 연장 안내
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-emerald-600 font-medium">정회원이 되시면 각종 행사에서 풍성한 혜택을 누리실 수 있습니다.</p>
          </div>
          <div className="px-6 py-5">
            <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-slate-500">신규 회원 입회비</dt>
                <dd className="mt-1 text-sm text-slate-900">
                  <span className="line-through text-slate-400">100,000원</span> <span className="font-semibold text-emerald-600">50,000원</span>
                  <div className="text-xs text-slate-500 mt-0.5">(한시적 할인 적용)</div>
                </dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-slate-500">신규 및 기존 회원 연회비</dt>
                <dd className="mt-1 text-sm text-slate-900 font-semibold text-slate-800">
                  50,000원
                </dd>
              </div>
            </dl>
          </div>
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100">
            <div className="text-sm font-medium text-slate-700">정회원비 입금 계좌</div>
            <div className="mt-1 text-lg font-bold text-slate-900 tracking-wide bg-white p-3 rounded border border-slate-200 flex justify-between items-center sm:flex-row flex-col sm:items-center items-start gap-2">
              <span>카카오뱅크 3333-19-1593503</span>
              <span className="text-sm font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded text-right whitespace-normal">예금주: 스터디카페독서실운영자협회<br/>(김영진)</span>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}

export default App;
