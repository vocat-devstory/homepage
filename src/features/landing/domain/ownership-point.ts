/** "단어장은 내 것" 섹션에서 말하는 항목. 보여주는 순서도 이 순서입니다. */
export enum OwnershipPoint {
  Offline = 'offline',
  Unlimited = 'unlimited',
  Import = 'import',
  Backup = 'backup',
  Share = 'share',
}

export const ownershipPoints: readonly OwnershipPoint[] = Object.values(OwnershipPoint);
