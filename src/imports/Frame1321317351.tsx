import svgPaths from "./svg-ob3ai6n7ed";

function SidebarSubItem() {
  return (
    <div className="absolute bg-[#00439c] content-stretch flex gap-[8px] items-center justify-center left-0 pl-[12px] pr-[8px] rounded-[6px] size-[32px] top-0" data-name="_sidebar_sub-item">
      <div className="-translate-y-1/2 absolute bg-[#52b4ff] h-[20px] left-0 rounded-br-[4px] rounded-tr-[4px] top-1/2 w-[4px]" data-name="indicator" />
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="flag">
        <div className="absolute inset-[14.58%_18.75%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 17">
            <path d={svgPaths.pe496200} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="relative size-full">
      <SidebarSubItem />
    </div>
  );
}