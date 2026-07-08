import { Link } from "react-router";

export default function SidebarWidget() {
  return (
    <div
      className={`
        mx-auto mb-10 w-full max-w-60 rounded-2xl bg-[#C9C1B1] px-4 py-5 text-center dark:bg-[#2C3B4D]`}
    >
      <h3 className="mb-2 font-semibold text-[#1B2632] dark:text-white">
        APC Desk
      </h3>
      <p className="mb-4 text-[#2C3B4D] text-theme-sm dark:text-[#C9C1B1]">
        Static view of stockpiles, contracts, shipments, and margin snapshots.
      </p>
      <Link
        to="/reports"
        className="flex items-center justify-center p-3 font-medium text-[#1B2632] rounded-lg bg-[#FFB162] text-theme-sm hover:bg-[#e89b50]"
      >
        View Reports
      </Link>
    </div>
  );
}
