export enum ButtonVariant {
  /** 글자색으로 채운 기본 버튼 */
  Primary = 'primary',
  /** 테두리만 있는 버튼 (앱 카드 스타일) */
  Secondary = 'secondary',
  Premium = 'premium',
  Pro = 'pro',
}

/** 높이는 앱 dimens의 buttonHeight / Middle / Large와 같습니다. */
export enum ButtonSize {
  Md = 'md',
  Lg = 'lg',
  Xl = 'xl',
}

export const buttonHeights: Record<ButtonSize, string> = {
  [ButtonSize.Md]: '42px',
  [ButtonSize.Lg]: '50px',
  [ButtonSize.Xl]: '58px',
};
