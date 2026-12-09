"use client";

import { Share2 } from "lucide-react";
import { useToast } from "@/components/providers/ToastProvider";
import styles from "./ShareButton.module.css";

// 공유하기 (DESIGN.md 4절): 휴대폰처럼 손가락으로 쓰는 화면이고 기기 공유 창이 있으면 그 창을, 아니면 링크를 복사하고 토스트로 알린다.
// 손가락 화면만 고르는 까닭: Windows·macOS의 Chrome 에도 navigator.share 가 있어서, 그대로 두면 컴퓨터에서도 OS 공유 창이 뜬다
// 새 색을 만들지 않고 상세 화면 찜 단추(labeled)와 같은 모양·토큰을 쓴다
export function ShareButton({ title }: { title: string }) {
  const toast = useToast();

  async function onClick() {
    const url = window.location.href;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    if (touch && typeof navigator.share === "function") {
      try {
        await navigator.share({ title: `${title} — 모아`, url });
        return;
      } catch (error) {
        // 사용자가 공유 창을 닫은 것 — 알릴 것이 없다
        if (error instanceof DOMException && error.name === "AbortError") return;
        // 그 밖의 실패는 링크 복사로 넘어간다
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      toast.show("링크를 복사했어요");
    } catch {
      toast.show("링크를 복사하지 못했어요. 주소창의 주소를 복사해 주세요", "error");
    }
  }

  return (
    <button type="button" className={styles.button} onClick={onClick} aria-label={`${title} 공유하기`}>
      <Share2 size={20} aria-hidden="true" />
      <span className={styles.label}>공유</span>
    </button>
  );
}
