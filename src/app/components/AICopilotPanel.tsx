import svgPaths from "../../imports/svg-w9qisx7pmk";
import type { CopilotTab } from "../../imports/CoPilot";
import { useState, useRef, useEffect } from "react";

interface AICopilotPanelProps {
  activeTab?: CopilotTab;
  onClose?: () => void;
  activeView?: string;
  onTransactionsLoad?: () => void;
}

interface ChatMessage {
  id: number;
  type: "user" | "ai";
  text: string;
  time: string;
}

/* ─── Workflows tab ─── */
function WorkflowsContent({ onClose }: { onClose?: () => void }) {
  return (
    <>
      {/* Header */}
      <div className="bg-white shrink-0 w-full">
        <div className="flex items-center px-[12px] py-[4px] w-full gap-[8px]">
          <ChevronIcon onClick={onClose} />
          <p className="flex-1 font-['Inter',sans-serif] font-semibold leading-[22px] text-[#25282e] text-[18px]">
            Workflows
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center overflow-auto p-[12px] gap-[12px]">
        <p className="font-['Inter',sans-serif] font-semibold leading-[20px] text-[#656c78] text-[16px] w-full">
          AML Triage (high risk)
        </p>

        {/* Card 1 */}
        <div className="bg-white relative rounded-[6px] shrink-0 w-full">
          <div aria-hidden className="absolute border-2 border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[6px]" />
          <div className="flex items-center p-[12px] w-full gap-[8px]">
            <RadioCircle />
            <div className="flex-1 flex flex-col items-start justify-center min-w-0">
              <div className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px]">
                <p className="mb-0">Mark detections (Unusual/</p>
                <p>Not Unusual)</p>
              </div>
            </div>
            <ArrowRightIcon />
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white relative rounded-[6px] shrink-0 w-full">
          <div aria-hidden className="absolute border-2 border-[#0074e8] border-solid inset-0 pointer-events-none rounded-[6px]" />
          <div className="flex items-center p-[12px] w-full gap-[8px]">
            <RadioCircle />
            <div className="flex-1 flex flex-col items-start justify-center min-w-0">
              <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] whitespace-nowrap">
                Review Transactions
              </p>
            </div>
            <ArrowRightIcon />
          </div>
        </div>
      </div>
    </>
  );
}

/* ─── AI Copilot tab ─── */
function AICopilotContent({ onClose, activeView, onTransactionsLoad }: { onClose?: () => void; activeView?: string; onTransactionsLoad?: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getNow = () => {
    const d = new Date();
    const day = d.getDate();
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const h = d.getHours();
    const m = d.getMinutes().toString().padStart(2, "0");
    const ampm = h >= 12 ? "PM" : "AM";
    return `${day} ${months[d.getMonth()]}, ${h % 12 || 12}:${m} ${ampm}`;
  };

  const isTransactionQuery = (text: string) => {
    const lower = text.toLowerCase();
    return lower.includes("transaction") || lower.includes("show") || lower.includes("chart") || lower.includes("period") || lower.includes("month");
  };

  const handleSend = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    const now = getNow();
    const userMsg: ChatMessage = { id: Date.now(), type: "user", text: trimmed, time: now };
    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      let responseText: string;
      if (activeView === "transactions" && isTransactionQuery(trimmed)) {
        responseText = "Here is the chart with the transactions for the past 12 months...";
        onTransactionsLoad?.();
      } else {
        responseText = "I can help you investigate this subject. Try asking about transactions, risk scores, or screening results.";
      }
      const aiMsg: ChatMessage = { id: Date.now() + 1, type: "ai", text: responseText, time: getNow() };
      setMessages((prev) => [...prev, aiMsg]);
    }, 1200);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <div className="bg-white shrink-0 w-full">
        <div className="flex items-center px-[12px] py-[4px] w-full gap-[8px]">
          <ChevronIcon onClick={onClose} />
          <p className="flex-1 font-['Inter',sans-serif] font-semibold leading-[22px] text-[#25282e] text-[18px]">
            AI Copilot Exploration
          </p>
          {/* Plus icon */}
          <div className="flex items-center justify-center p-[4px] rounded-[3px] shrink-0 cursor-pointer hover:bg-[#f0f2f5] transition-colors">
            <div className="overflow-clip relative shrink-0 size-[24px]">
              <div className="absolute inset-[17.71%]">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.5 15.5">
                  <path d="M8.75 0H6.75V6.75H0V8.75H6.75V15.5H8.75V8.75H15.5V6.75H8.75V0Z" fill="#656C78" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="flex-1 flex flex-col overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(102.271deg, rgb(204, 227, 252) 0%, rgb(247, 243, 250) 52.877%, rgb(255, 251, 248) 100%)",
        }}
      >
        {/* Messages area */}
        <div className="flex-1 overflow-auto flex flex-col justify-end">
          <div className="flex flex-col gap-[12px] p-[12px]">
            {messages.length === 0 && (
              <div className="flex-1 flex flex-col items-center justify-center gap-[12px] py-[80px]">
                <div className="flex items-center justify-center p-[4px] shrink-0">
                  <div className="overflow-clip relative shrink-0 size-[24px]">
                    <div className="absolute inset-[4.17%]">
                      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
                        <path d={svgPaths.p3ed94500} fill="url(#ai_sparkle_grad_chat)" />
                        <defs>
                          <linearGradient gradientUnits="userSpaceOnUse" id="ai_sparkle_grad_chat" x1="0" x2="22" y1="11" y2="11">
                            <stop stopColor="#0074E8" />
                            <stop offset="1" stopColor="#A933FB" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px] whitespace-normal text-center">
                  AI-Driven Subject Investigation Companion
                </p>
              </div>
            )}

            {messages.map((msg) =>
              msg.type === "user" ? (
                <div key={msg.id} className="flex flex-col gap-[8px] items-end max-w-[318px] self-end">
                  <p className="font-['Inter',sans-serif] font-normal leading-[12px] text-[#656c78] text-[10px] text-right w-full">
                    {msg.time}
                  </p>
                  <div className="bg-[#f0f4f8] flex items-center max-w-[318px] px-[12px] py-[4px] rounded-bl-[12px] rounded-br-[12px] rounded-tl-[12px] relative">
                    <div aria-hidden className="absolute border border-[#d0d7de] border-solid inset-[-1px] pointer-events-none rounded-bl-[13px] rounded-br-[13px] rounded-tl-[13px]" />
                    <p className="font-['Inter',sans-serif] font-normal leading-[21px] text-[#25282e] text-[14px] text-right">
                      {msg.text}
                    </p>
                  </div>
                </div>
              ) : (
                <div key={msg.id} className="flex flex-col gap-[8px] items-start max-w-[318px] w-full">
                  <p className="font-['Inter',sans-serif] font-normal leading-[12px] text-[#656c78] text-[10px] w-full">
                    {msg.time}
                  </p>
                  <div className="bg-white flex flex-col items-start justify-center max-w-[318px] rounded-bl-[12px] rounded-br-[12px] rounded-tr-[12px] w-full relative">
                    <div aria-hidden className="absolute border border-[#d0d7de] border-solid inset-[-1px] pointer-events-none rounded-bl-[13px] rounded-br-[13px] rounded-tr-[13px]" />
                    {/* AI Response Header */}
                    <div className="shrink-0 w-full">
                      <div className="flex items-center px-[12px] py-[4px] w-full gap-[8px]">
                        <div className="bg-[#e6f7ff] flex items-center justify-center p-[4px] rounded-[16px] shrink-0">
                          <div className="overflow-clip relative shrink-0 size-[20px]">
                            <div className="absolute inset-[4.17%]">
                              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.334 18.334">
                                <path d={svgPaths.p3ed94500} fill={`url(#ai_resp_grad_${msg.id})`} />
                                <defs>
                                  <linearGradient gradientUnits="userSpaceOnUse" id={`ai_resp_grad_${msg.id}`} x1="0" x2="18.334" y1="9.167" y2="9.167">
                                    <stop stopColor="#0074E8" />
                                    <stop offset="1" stopColor="#A933FB" />
                                  </linearGradient>
                                </defs>
                              </svg>
                            </div>
                          </div>
                        </div>
                        <p className="flex-1 font-['Inter',sans-serif] font-semibold leading-[18px] text-[#25282e] text-[14px]">
                          AI Copilot Response
                        </p>
                        <div className="flex items-center justify-center p-[4px] rounded-[3px] shrink-0 cursor-pointer hover:bg-[#f0f2f5]">
                          <svg width="17.5" height="3.5" viewBox="0 0 17.5 3.5" fill="none">
                            <circle cx="1.75" cy="1.75" r="1.75" fill="#656C78" />
                            <circle cx="8.75" cy="1.75" r="1.75" fill="#656C78" />
                            <circle cx="15.75" cy="1.75" r="1.75" fill="#656C78" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="bg-[#d0d7de] h-px shrink-0 w-full" />
                    <div className="flex flex-col gap-[12px] items-start p-[12px] w-full">
                      <p className="font-['Inter',sans-serif] font-normal leading-[21px] text-[#25282e] text-[14px]">
                        {msg.text}
                      </p>
                    </div>
                  </div>
                </div>
              )
            )}

            {isTyping && (
              <div className="flex flex-col gap-[8px] items-start max-w-[318px] w-full">
                <div className="bg-white flex items-center px-[12px] py-[10px] rounded-bl-[12px] rounded-br-[12px] rounded-tr-[12px] relative">
                  <div aria-hidden className="absolute border border-[#d0d7de] border-solid inset-[-1px] pointer-events-none rounded-bl-[13px] rounded-br-[13px] rounded-tr-[13px]" />
                  <div className="flex gap-[4px]">
                    <div className="size-[6px] rounded-full bg-[#656c78] animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="size-[6px] rounded-full bg-[#656c78] animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="size-[6px] rounded-full bg-[#656c78] animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Text input */}
        <div className="bg-white rounded-tl-[16px] rounded-tr-[16px] shrink-0 w-full">
          <div className="flex flex-col items-start p-[12px] w-full">
            <div className="bg-white h-[40px] relative rounded-[3px] shrink-0 w-full">
              <div aria-hidden className="absolute border border-[#d0d7de] border-solid inset-0 pointer-events-none rounded-[3px]" />
              <div className="flex items-center px-[12px] size-full gap-[8px]">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask Copilot a question..."
                  className="flex-1 font-['Inter',sans-serif] font-normal leading-[21px] text-[14px] text-[#25282e] placeholder:text-[#656c78] bg-transparent outline-none border-none"
                />
                <div
                  className="overflow-clip relative shrink-0 size-[20px] cursor-pointer"
                  onClick={handleSend}
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M17.4 2.6L2.6 8.4L8 10L14 6L10 12L11.6 17.4L17.4 2.6Z" stroke={inputText.trim() ? "#0074e8" : "#656C78"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ─── History tab ─── */
function HistoryContent({ onClose }: { onClose?: () => void }) {
  const conversations = [
    { id: 1, title: "Subject risk assessment query", date: "20 November, 4:57 PM", preview: "Discussed risk factors and PEP status..." },
    { id: 2, title: "Transaction pattern analysis", date: "19 November, 2:30 PM", preview: "Analyzed unusual wire transfers..." },
    { id: 3, title: "KYC document verification", date: "18 November, 11:15 AM", preview: "Reviewed identity documents and..." },
    { id: 4, title: "Sanctions screening results", date: "15 November, 9:45 AM", preview: "Checked OFAC and EU sanctions lists..." },
  ];

  return (
    <>
      <div className="bg-white shrink-0 w-full">
        <div className="flex items-center px-[12px] py-[4px] w-full gap-[8px]">
          <ChevronIcon onClick={onClose} />
          <p className="flex-1 font-['Inter',sans-serif] font-semibold leading-[22px] text-[#25282e] text-[18px]">
            Previous Conversations
          </p>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-auto">
        {conversations.map((conv) => (
          <div
            key={conv.id}
            className="flex flex-col gap-[4px] px-[16px] py-[12px] border-b border-[#e7ecf1] cursor-pointer hover:bg-[#f5f7fa] transition-colors"
          >
            <p className="font-['Inter',sans-serif] font-semibold text-[13px] leading-[18px] text-[#25282e]">
              {conv.title}
            </p>
            <p className="font-['Inter',sans-serif] text-[12px] leading-[16px] text-[#656c78]">
              {conv.preview}
            </p>
            <p className="font-['Inter',sans-serif] text-[11px] leading-[14px] text-[#8c939f]">
              {conv.date}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}

/* ─── Saved / Bookmarked tab ─── */
function SavedContent({ onClose }: { onClose?: () => void }) {
  return (
    <>
      <div className="bg-white shrink-0 w-full">
        <div className="flex items-center px-[12px] py-[4px] w-full gap-[8px]">
          <ChevronIcon onClick={onClose} />
          <p className="flex-1 font-['Inter',sans-serif] font-semibold leading-[22px] text-[#25282e] text-[18px]">
            Saved Responses for Narrative
          </p>
        </div>
      </div>

      <div
        className="flex-1 flex flex-col overflow-auto"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(255,255,255,0) 60%, rgb(237, 233, 245) 100%)",
        }}
      >
        <div className="flex flex-col gap-[16px] p-[16px]">
          {/* User message */}
          <div className="flex flex-col items-end gap-[4px]">
            <p className="font-['Inter',sans-serif] text-[11px] leading-[14px] text-[#0074e8]">
              20 November, 4:57 PM
            </p>
            <div className="bg-white border border-[#d5dbe1] rounded-[8px] px-[14px] py-[10px] max-w-[85%]">
              <p className="font-['Inter',sans-serif] text-[13px] leading-[18px] text-[#25282e]">
                what is the subject name
              </p>
            </div>
          </div>

          {/* AI response */}
          <div className="flex flex-col items-start gap-[4px]">
            <p className="font-['Inter',sans-serif] text-[11px] leading-[14px] text-[#8c939f]">
              20 November, 4:57 PM
            </p>
            <div className="bg-white border border-[#d5dbe1] rounded-[8px] px-[14px] py-[10px] max-w-[90%]">
              <p className="font-['Inter',sans-serif] text-[13px] leading-[18px] text-[#25282e]">
                The subject name is DION WORLEY.
              </p>
            </div>
            {/* Action icons */}
            <div className="flex items-center gap-[4px] w-full mt-[2px]">
              {/* Copy icon */}
              <div className="flex items-center justify-center p-[4px] rounded-[4px] cursor-pointer hover:bg-[#f0f2f5] transition-colors">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M5 2H12C12.5523 2 13 2.44772 13 3V11" stroke="#8c939f" strokeWidth="1.5" strokeLinecap="round" />
                  <rect x="3" y="4" width="8" height="10" rx="1" stroke="#8c939f" strokeWidth="1.5" />
                </svg>
              </div>

              <div className="flex-1" />

              {/* Thumbs up */}
              <div className="flex items-center justify-center p-[4px] rounded-[4px] cursor-pointer hover:bg-[#f0f2f5] transition-colors">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4.5 7L7 2C7.5 2 9 2.5 9 4.5V6H12.5C13.3 6 13.9 6.8 13.7 7.6L12.3 12.6C12.2 13 11.8 13.3 11.4 13.3H6.5C6.2 13.3 5.9 13.2 5.7 13L4.5 12" stroke="#8c939f" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="2" y="7" width="2.5" height="5.3" rx="0.5" stroke="#8c939f" strokeWidth="1.3" />
                </svg>
              </div>

              {/* Thumbs down */}
              <div className="flex items-center justify-center p-[4px] rounded-[4px] cursor-pointer hover:bg-[#f0f2f5] transition-colors">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M11.5 9L9 14C8.5 14 7 13.5 7 11.5V10H3.5C2.7 10 2.1 9.2 2.3 8.4L3.7 3.4C3.8 3 4.2 2.7 4.6 2.7H9.5C9.8 2.7 10.1 2.8 10.3 3L11.5 4" stroke="#8c939f" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="11.5" y="3.7" width="2.5" height="5.3" rx="0.5" stroke="#8c939f" strokeWidth="1.3" />
                </svg>
              </div>

              {/* More / ellipsis */}
              <div className="flex items-center justify-center p-[4px] rounded-[4px] cursor-pointer hover:bg-[#f0f2f5] transition-colors">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="3.5" cy="8" r="1.2" fill="#8c939f" />
                  <circle cx="8" cy="8" r="1.2" fill="#8c939f" />
                  <circle cx="12.5" cy="8" r="1.2" fill="#8c939f" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ─── Shared small components ─── */
function ChevronIcon({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex items-center justify-center p-[4px] rounded-[3px] shrink-0 cursor-pointer" onClick={onClick}>
      <div className="overflow-clip relative shrink-0 size-[24px]">
        <div className="absolute inset-[26.12%_38.54%_26.04%_34.38%]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.49902 11.4816">
            <path d={svgPaths.p19f4be00} fill="#656C78" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function RadioCircle() {
  return (
    <div className="bg-white relative rounded-[20px] shrink-0 size-[24px]">
      <div aria-hidden className="absolute border-2 border-[#8c939f] border-solid inset-0 pointer-events-none rounded-[20px]" />
    </div>
  );
}

function ArrowRightIcon() {
  return (
    <div className="flex items-center justify-center px-[4px] rounded-[3px] shrink-0 cursor-pointer">
      <div className="overflow-clip relative shrink-0 size-[20px]">
        <div className="absolute inset-[21.95%_17.71%_21.87%_17.71%]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.917 11.2345">
            <path d={svgPaths.p1cdd3c00} fill="#0074E8" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Panel ─── */
export function AICopilotPanel({ activeTab = "workflows", onClose, activeView, onTransactionsLoad }: AICopilotPanelProps) {
  return (
    <div className="flex flex-col h-full shrink-0 w-[342px] relative bg-white">
      {/* Left border divider */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-[#e7ecf1] z-[1]" />

      {activeTab === "workflows" && <WorkflowsContent onClose={onClose} />}
      {activeTab === "ai" && <AICopilotContent onClose={onClose} activeView={activeView} onTransactionsLoad={onTransactionsLoad} />}
      {activeTab === "history" && <HistoryContent onClose={onClose} />}
      {activeTab === "saved" && <SavedContent onClose={onClose} />}
    </div>
  );
}