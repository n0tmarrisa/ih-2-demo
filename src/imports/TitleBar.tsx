import svgPaths from "./svg-qc1hlig2ch";

function Frame() {
  return (
    <div className="bg-[#f0f4f8] overflow-clip relative rounded-[4px] size-[32px]">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-1/2 size-[20px] top-1/2">
        <div className="-scale-y-100 flex-none">
          <div className="overflow-clip relative size-[20px]" data-name="list">
            <div className="absolute inset-[29.17%_12.5%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 8.33333">
                <path d={svgPaths.p119a0000} fill="var(--fill-0, #0074E8)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="content">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[22px] not-italic relative shrink-0 text-[#656c78] text-[18px] whitespace-nowrap">John Rolands</p>
    </div>
  );
}

function BreadcrumbMedium() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="_breadcrumb_medium">
      <Content1 />
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="content">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[22px] not-italic relative shrink-0 text-[#656c78] text-[18px] whitespace-nowrap">Cases</p>
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="content">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[22px] not-italic relative shrink-0 text-[#656c78] text-[18px] whitespace-nowrap">Case-001</p>
    </div>
  );
}

function BreadcrumbMedium1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="_breadcrumb_medium">
      <Content3 />
    </div>
  );
}

function Breadcrumb() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="breadcrumb">
      <BreadcrumbMedium />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[28px] not-italic relative shrink-0 text-[#bac0c7] text-[22px] text-center tracking-[0.44px] w-[16px]">/</p>
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="_breadcrumb_medium">
        <Content2 />
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[28px] not-italic relative shrink-0 text-[#bac0c7] text-[22px] text-center tracking-[0.44px] w-[16px]">/</p>
      <BreadcrumbMedium1 />
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="title">
      <Breadcrumb />
    </div>
  );
}

function Content4() {
  return <div className="content-stretch flex gap-[4px] items-center shrink-0" data-name="content" />;
}

function BreadcrumbMedium2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="_breadcrumb_medium">
      <Content4 />
    </div>
  );
}

function Breadcrumb1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="breadcrumb">
      <BreadcrumbMedium2 />
    </div>
  );
}

function Title1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="title">
      <Breadcrumb1 />
    </div>
  );
}

function TitleSection() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="title section">
      <Title />
      <Title1 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative">
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none">
          <Frame />
        </div>
      </div>
      <TitleSection />
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Make Decision</p>
    </div>
  );
}

function Buttons1() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0" data-name="buttons">
      <div className="bg-[#0074e8] content-stretch flex gap-[8px] h-[40px] items-center justify-center px-[20px] py-[9.5px] relative rounded-[3px] shrink-0" data-name="button">
        <Label />
      </div>
    </div>
  );
}

function Actions1() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-end relative shrink-0" data-name="actions">
      <Buttons1 />
    </div>
  );
}

function Buttons() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0" data-name="buttons">
      <Actions1 />
    </div>
  );
}

function Actions() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-end relative shrink-0" data-name="actions">
      <Buttons />
    </div>
  );
}

function Core() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="core">
      <Frame1 />
      <Actions />
    </div>
  );
}

function Content() {
  return (
    <div className="bg-white h-[56px] relative shrink-0 w-full" data-name="content">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[24px] py-[8px] relative size-full">
          <Core />
        </div>
      </div>
    </div>
  );
}

export default function TitleBar() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative size-full" data-name="title bar">
      <Content />
    </div>
  );
}