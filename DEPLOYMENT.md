# Galaxy Survivor 배포

## 현재 구성

- 프런트엔드: Vite 정적 빌드
- 빌드 명령: `npm run build:web`
- 산출물: `dist/`
- 호스팅 권장: Vercel + GitHub

## Vercel 연결

1. 이 폴더를 GitHub 저장소에 올립니다.
2. Vercel에서 `Add New → Project`를 선택하고 저장소를 연결합니다.
3. Root Directory를 이 프로젝트 폴더로 지정합니다.
4. `vercel.json`의 설정을 그대로 사용해 배포합니다.
5. Pull Request는 Preview, `main` 병합은 Production으로 운영합니다.

## 배포 전 확인

```powershell
npm ci
npm run build:web
```

`dist/index.html`과 `dist/assets/`가 생성되면 정적 배포 준비가 된 상태입니다.

## 운영 전환 메모

현재 게임의 브라우저 저장 데이터는 계정·기기 간 동기화되지 않습니다. 정식 운영 전에 Supabase Auth/Postgres를 연결하고, 랭킹 제출·코인·파츠·시즌 패스 보상은 서버 API를 통해 검증해야 합니다. 클라이언트가 직접 점수나 재화를 확정하는 구조는 운영 배포 전에 제거해야 합니다.
