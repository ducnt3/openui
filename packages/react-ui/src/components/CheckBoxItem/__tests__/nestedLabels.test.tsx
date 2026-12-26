// @vitest-environment jsdom
import { RadioGroup } from "@radix-ui/react-radio-group";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";
import { RadioItem } from "../../RadioItem";
import { CheckBoxItem } from "../CheckBoxItem";

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function mount(node: React.ReactNode) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  act(() => createRoot(container).render(node));
  return container;
}

describe("nested labels", () => {
  it("CheckBoxItem renders a single label and toggles on text click", () => {
    const onChange = vi.fn();
    const c = mount(<CheckBoxItem label="Accept" onChange={onChange} />);
    expect(c.querySelectorAll("label")).toHaveLength(1);
    expect(c.querySelectorAll("label label")).toHaveLength(0);
    const text = Array.from(c.querySelectorAll("*")).find(
      (e) => e.textContent === "Accept" && e.children.length === 0,
    )!;
    act(() => (text as HTMLElement).click());
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("RadioItem renders a single label and selects on text click", () => {
    const onValueChange = vi.fn();
    const c = mount(
      <RadioGroup onValueChange={onValueChange}>
        <RadioItem value="a" label="Option A" />
      </RadioGroup>,
    );
    expect(c.querySelectorAll("label")).toHaveLength(1);
    const text = Array.from(c.querySelectorAll("*")).find(
      (e) => e.textContent === "Option A" && e.children.length === 0,
    )!;
    act(() => (text as HTMLElement).click());
    expect(onValueChange).toHaveBeenCalledWith("a");
  });
});
