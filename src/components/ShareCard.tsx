import { forwardRef } from 'react';
import { APP_URL } from '../lib/site';

interface ShareCardProps {
  fortune: string;
  numbers: string;
  date: string;
}

const ShareCard = forwardRef<HTMLDivElement, ShareCardProps>(
  ({ fortune, numbers, date }, ref) => (
    <div
      ref={ref}
      className="w-[640px] h-[640px] bg-[#141026] text-[#FFF6E5] flex flex-col items-center justify-center gap-6 p-12 text-center"
    >
      <p className="text-sm tracking-widest text-[#E8C57C]">Fortune cookie</p>
      <p className="font-fortune text-5xl font-medium leading-tight">
        “{fortune}”
      </p>
      <p className="text-lg text-[#A79BD8] tabular-nums">
        Lucky numbers · {numbers}
      </p>
      <p className="text-sm text-[#A79BD8]/70">{date}</p>
      <p className="text-base text-[#E8C57C]">Crack yours → {APP_URL}</p>
    </div>
  )
);
ShareCard.displayName = 'ShareCard';
export default ShareCard;
