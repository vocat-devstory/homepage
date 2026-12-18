/** 다른 단어장 앱과 다른 점 섹션에서 말하는 항목. 보여주는 순서도 이 순서입니다. */
export enum OwnershipPoint {
  Unlimited = 'unlimited',
  Import = 'import',
  Offline = 'offline',
  Languages = 'languages',
  Backup = 'backup',
  Share = 'share',
}

export const ownershipPoints: readonly OwnershipPoint[] = Object.values(OwnershipPoint);
