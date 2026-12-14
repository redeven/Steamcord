import { Focusable } from "@decky/ui";
import { FaUserFriends } from "react-icons/fa";
import { t } from "../i18n";
import { NavItem, navOrder, setNavHidden, useHiddenNav, useUiPreference } from "../uiPreferences";
import { IcBell, IcChat, IcEye, IcEyeSlash, IcPhone, IcUser } from "./Icons";
import { ToolBtn } from "./ServerHub";

const NAV_META: Record<NavItem, { icon: () => any; label: string }> = {
  dms: { icon: () => <IcUser />, label: "xv_dms" },
  friends: { icon: () => <FaUserFriends />, label: "friends" },
  servers: { icon: () => <IcChat />, label: "tab_servers" },
  conversations: { icon: () => <IcChat />, label: "conversations_title" },
  events: { icon: () => <IcBell />, label: "events" },
  call: { icon: () => <IcPhone />, label: "xv_call" },
};
export const navIcon = (item: NavItem) => NAV_META[item].icon();
export const navLabel = (item: NavItem) => t(NAV_META[item].label);

function LayoutRow({ icon, label, hidden, onToggle }: { icon: any; label: string; hidden: boolean; onToggle: () => void }) {
  return <Focusable flow-children="row" style={{ display: "flex", alignItems: "center", gap: 5, opacity: hidden ? .5 : 1 }}>
    <span style={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center", gap: 10, minHeight: 40, padding: "0 11px", marginBottom: 4, borderRadius: 9, background: "rgba(255,255,255,.045)" }}>
      {icon}<span style={{ overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{label}</span>
    </span>
    <ToolBtn title={t(hidden ? "nav_unhide" : "nav_hide")} onClick={onToggle}>{hidden ? <IcEye /> : <IcEyeSlash />}</ToolBtn>
  </Focusable>;
}

export function NavLayoutSettings() {
  const [serversFirst] = useUiPreference("servers_first");
  const hidden = useHiddenNav();
  return <div>
    <div style={{ fontSize: 12, opacity: .65, marginBottom: 8 }}>{t("nav_layout_desc")}</div>
    {navOrder(serversFirst).map((item) =>
      <LayoutRow key={item} icon={navIcon(item)} label={navLabel(item)} hidden={hidden.has(item)}
        onToggle={() => setNavHidden(item, !hidden.has(item))} />)}
  </div>;
}
