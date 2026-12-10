import type { ReactNode } from "react";
import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, Outlet, RouterProvider } from "@tanstack/react-router";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";

afterEach(cleanup);

async function renderRoute(path: string) {
  routeTree.update({ component: Outlet });
  Object.assign(routeTree.options, {
    shellComponent: ({ children }: { children: ReactNode }) => <>{children}</>,
  });
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
    context: { queryClient: new QueryClient() },
  });
  render(<RouterProvider router={router} />);
  await act(() => router.load());
}

const prepare = async () => screen.findByRole("button", { name: "Prepare inquiry draft" });
const enter = (label: string | RegExp, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

describe("Inquiry preparation", () => {
  it("keeps general contact separate from the two inquiry checklists", async () => {
    await renderRoute("/contact?type=unknown");
    expect(await screen.findByRole("link", { name: "Submit a Sourcing Request" })).toHaveAttribute(
      "href",
      "/submit-a-sourcing-request",
    );
    expect(screen.getByRole("link", { name: "Submit Your Product" })).toHaveAttribute(
      "href",
      "/submit-your-product",
    );
    expect(screen.getByRole("link", { name: "info@standards-intl.com" })).toHaveAttribute(
      "href",
      "mailto:info@standards-intl.com",
    );
    expect(screen.queryByRole("button", { name: "Prepare inquiry draft" })).not.toBeInTheDocument();
  });

  it.each([
    ["buyer", "Submit a Sourcing Request", "Email your requirements", "sales@standards-intl.com"],
    ["partner", "Submit Your Product", "Email your product details", "partner@standards-intl.com"],
  ])(
    "routes the legacy %s inquiry to its new contact channel",
    async (type, heading, link, email) => {
      await renderRoute(`/contact?type=${type}`);
      expect(await screen.findByRole("heading", { name: heading })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: link })).toHaveAttribute("href", `mailto:${email}`);
    },
  );

  it("prefills recognised intent and sector and focuses the first invalid field", async () => {
    await renderRoute("/submit-a-sourcing-request?intent=verification&sector=building-materials");
    fireEvent.click(await prepare());
    expect(screen.getByLabelText("What would you like help with?")).toHaveValue("verification");
    expect(screen.getByLabelText(/^Product category/)).toHaveValue("Building Materials");
    expect(screen.getByLabelText("Supplier or product scope")).toBeRequired();
    const first = screen.getByLabelText("Name");
    expect(first).toHaveFocus();
    expect(first).toHaveAttribute("aria-invalid", "true");
    expect(first).toHaveAccessibleDescription("This field is required.");
    expect(screen.getByRole("alert")).toHaveTextContent("Please check the highlighted fields");
  });

  it("requires a manufacturer with production in Egypt and prepares a local draft for a first exporter", async () => {
    await renderRoute("/submit-your-product?intent=invalid&sector=invalid");
    const button = await prepare();
    expect(screen.getByLabelText("What would you like help with?")).toHaveValue("product");
    expect(screen.getByLabelText(/^Product category/)).toHaveValue("");
    enter("Name", "Test Contact");
    enter("Company name", "Test Factory");
    enter("Business email", "contact@example.com");
    enter(/^Do you represent/, "No");
    enter(/^Production site/, "Giza");
    enter("Product and manufacturing capabilities", "Carton packaging");
    enter(/^Export experience/, "Preparing for first export");
    fireEvent.click(button);
    expect(screen.getByLabelText(/^Do you represent/)).toHaveFocus();
    expect(screen.getByLabelText(/^Do you represent/)).toHaveAccessibleDescription(
      "This service is for companies that manufacture the product in Egypt.",
    );
    expect(screen.queryByLabelText("Inquiry draft")).not.toBeInTheDocument();
    enter(/^Do you represent/, "Yes");
    expect(screen.getByLabelText(/^Do you represent/)).toHaveAttribute("aria-invalid", "false");
    enter("Business email", "contact@@example.com");
    fireEvent.click(button);
    const email = screen.getByLabelText("Business email");
    expect(email).toHaveFocus();
    expect(email).toHaveAccessibleDescription("Please enter a valid business email.");
    expect(screen.queryByLabelText("Inquiry draft")).not.toBeInTheDocument();

    enter("Business email", "contact@example.com");
    expect(email).toHaveAttribute("aria-invalid", "false");
    fireEvent.click(button);
    const draftField = screen.getByLabelText<HTMLTextAreaElement>("Inquiry draft");
    expect(draftField).toHaveFocus();
    const draft = draftField.value;
    const emailLink = screen.getByRole("link", { name: "Open draft in email" });
    const mailto = new URL(emailLink.getAttribute("href")!);
    expect(mailto.pathname).toBe("partner@standards-intl.com");
    expect(mailto.searchParams.get("body")).toBe(draft.replace(/\n/g, "\r\n"));
    expect(draft).toContain("Inquiry: Introduce a product manufactured in Egypt");
    expect(draft).toContain("Product and manufacturing capabilities: Carton packaging");
    expect(screen.getByRole("status")).toHaveTextContent("Copy it into your chosen app");
    expect(
      screen.getByRole("link", { name: /Chat on WhatsApp/ }).getAttribute("href"),
    ).not.toContain("Carton");
    expect(screen.getByRole("link", { name: "Email your product details" })).toHaveAttribute(
      "href",
      "mailto:partner@standards-intl.com",
    );
  });
});
