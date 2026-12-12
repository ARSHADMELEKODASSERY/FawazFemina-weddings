import { describe, expect, it } from "vitest";
import { personName, wedding } from "@/config/wedding";
import { partsInTz } from "@/lib/wedding-utils";

describe("Uploaded wedding schedule", () => {
  it("omits an unset or empty optional title", () => {
    expect(personName({ name: "Shameem Shah" })).toBe("Shameem Shah");
    expect(personName({ name: "Anjuna Parveen", title: "" })).toBe("Anjuna Parveen");
  });

  it("includes a title only when explicitly supplied", () => {
    expect(personName({ name: "Example Guest", title: "  Mr.  " })).toBe("Mr. Example Guest");
  });
  it("uses Sunday 20 December 2026 for the wedding and countdown", () => {
    expect(wedding.mainDate).toBe("2026-12-20T18:00:00+05:30");
    expect(wedding.events).toHaveLength(1);
    expect(wedding.events[0]?.start).toBe(wedding.mainDate);
    expect(partsInTz(wedding.mainDate, wedding.timezone).weekday).toBe("Sunday");
  });

  it("runs from 6 pm to 9 pm in India", () => {
    expect(wedding.timezone).toBe("Asia/Kolkata");
    expect(wedding.events[0]?.start).toBe("2026-12-20T18:00:00+05:30");
    expect(wedding.events[0]?.end).toBe("2026-12-20T21:00:00+05:30");
  });

  it("targets the supplied Ferry Land venue rather than a placeholder location", () => {
    const event = wedding.events[0];
    expect(event?.venue).toBe("Ferry Land");
    expect(event?.address).toBe("Karuvanthuruthy");
    expect(new URL(event?.mapsUrl ?? "").searchParams.get("query")).toBe("Ferry Land Karuvanthuruthy");
  });

  it("uses the corrected groom and bride family addresses", () => {
    expect(wedding.groom.address).toBe("Vellekatt House, Chaliyappadam, Chaliyam");
    expect(wedding.bride.address).toBe("Melechitadi House, Kanniparamb, Mavoor");
  });
});