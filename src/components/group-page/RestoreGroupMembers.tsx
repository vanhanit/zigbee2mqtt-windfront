import { memo, useCallback } from "react";
import { useTranslation } from "react-i18next";
import type { Group } from "../../types.js";
import { sendMessage } from "../../websocket/WebSocketManager.js";
import Button from "../Button.js";

interface RestoreGroupMembersProps {
    sourceIdx: number;
    group: Group;
}

const RestoreGroupMembers = memo(({ sourceIdx, group }: RestoreGroupMembersProps) => {
    const { t } = useTranslation("groups");

    const onRestoreClick = useCallback(
        async () =>
            await sendMessage(
                sourceIdx,
                // @ts-expect-error not yet in upstream Zigbee2MQTT API types
                "bridge/request/group/members/restore",
                { group: group.id.toString() },
            ),
        [sourceIdx, group.id],
    );

    return (
        <>
            <h2 className="text-lg font-semibold">{t(($) => $.restore_members_header)}</h2>
            <p className="mb-3 text-sm">{t(($) => $.restore_members_info)}</p>
            <Button<void> onClick={onRestoreClick} className="btn btn-primary" disabled={group.members.length === 0}>
                {t(($) => $.restore_members)}
            </Button>
        </>
    );
});

export default RestoreGroupMembers;
