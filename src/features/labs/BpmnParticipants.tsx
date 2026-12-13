import { useLanguage } from "../../app/language";
import { AutosaveField } from "../../components/AutosaveField";
import {
  maxDiagramPools,
  maxPoolLanes,
  withDiagramPools,
  type DiagramPool,
  type Flowchart,
} from "../../core/flowchart";

export function BpmnParticipants({
  chart,
  save,
  activity = false,
}: {
  chart: Flowchart;
  activity?: boolean;
  save: (change: (current: Flowchart) => Flowchart) => void;
}) {
  const { t } = useLanguage();
  const newLane = (label: string) => ({ id: crypto.randomUUID(), label });
  const newPool = (label: string, lane: string): DiagramPool => ({
    id: crypto.randomUUID(),
    label,
    lanes: [newLane(lane)],
  });
  const editPool = (id: string, edit: (pool: DiagramPool) => DiagramPool) =>
    save((current) => ({
      ...current,
      pools: current.pools?.map((pool) => (pool.id === id ? edit(pool) : pool)),
    }));

  if (!chart.pools) {
    return (
      <section className="inset">
        <h2>{t("participants-and-lanes")}</h2>
        <p>{t("add-a-first-pool-to-organize-your-existing")}</p>
        <button
          onClick={() =>
            save((current) =>
              withDiagramPools(
                current,
                newPool(t("tr-c-m-c-nursery"), t("counter")),
              ),
            )
          }
        >
          {t("create-first-pool")}
        </button>
      </section>
    );
  }

  return (
    <section className="inset">
      <h2>{t(activity ? "activity-partitions" : "participants-and-lanes")}</h2>
      <p>
        {t(
          activity
            ? "activity-partition-intro"
            : "assign-a-lane-to-each-step-move-its",
        )}
      </p>
      {chart.pools.map((pool, index) => (
        <details className="inset" key={pool.id}>
          <summary>
            {pool.label || t(`Pool ${index + 1}`, `Pool ${index + 1}`)}
          </summary>
          <AutosaveField
            label={t(activity ? "activity-name" : "participant-name")}
            value={pool.label}
            maxLength={60}
            save={(label) =>
              editPool(pool.id, (current) => ({ ...current, label }))
            }
          />
          {pool.lanes.map((lane, laneIndex) => (
            <div className="actions" key={lane.id}>
              <AutosaveField
                label={t(
                  `Tên làn ${laneIndex + 1}`,
                  `Lane ${laneIndex + 1} name`,
                )}
                value={lane.label}
                maxLength={40}
                save={(label) =>
                  editPool(pool.id, (current) => ({
                    ...current,
                    lanes: current.lanes.map((item) =>
                      item.id === lane.id ? { ...item, label } : item,
                    ),
                  }))
                }
              />
              <button
                disabled={
                  pool.lanes.length === 1 ||
                  chart.nodes.some((node) => node.laneId === lane.id)
                }
                onClick={() =>
                  save((current) => ({
                    ...current,
                    pools: current.pools?.map((item) =>
                      item.id === pool.id &&
                      item.lanes.length > 1 &&
                      !current.nodes.some((node) => node.laneId === lane.id)
                        ? {
                            ...item,
                            lanes: item.lanes.filter(
                              (existing) => existing.id !== lane.id,
                            ),
                          }
                        : item,
                    ),
                  }))
                }
              >
                {t(`Xóa làn ${laneIndex + 1}`, `Remove lane ${laneIndex + 1}`)}
              </button>
            </div>
          ))}
          <div className="actions">
            <button
              disabled={pool.lanes.length >= maxPoolLanes}
              onClick={() =>
                editPool(pool.id, (current) =>
                  current.lanes.length < maxPoolLanes
                    ? {
                        ...current,
                        lanes: [...current.lanes, newLane(t("new-lane"))],
                      }
                    : current,
                )
              }
            >
              {t("add-lane")}
            </button>
            {!activity && (
              <button
                disabled={
                  chart.pools?.length === 1 ||
                  chart.nodes.some((node) =>
                    pool.lanes.some((lane) => lane.id === node.laneId),
                  )
                }
                onClick={() =>
                  save((current) => {
                    const existing = current.pools?.find(
                      (item) => item.id === pool.id,
                    );
                    if (
                      !existing ||
                      !current.pools ||
                      current.pools.length < 2 ||
                      current.nodes.some((node) =>
                        existing.lanes.some((lane) => lane.id === node.laneId),
                      )
                    )
                      return current;
                    return {
                      ...current,
                      pools: current.pools.filter(
                        (item) => item.id !== pool.id,
                      ),
                    };
                  })
                }
              >
                {t("remove-empty-pool")}
              </button>
            )}
          </div>
        </details>
      ))}
      {!activity && (
        <button
          disabled={chart.pools.length >= maxDiagramPools}
          onClick={() =>
            save((current) => {
              if (!current.pools || current.pools.length >= maxDiagramPools)
                return current;
              return {
                ...current,
                pools: [
                  ...current.pools,
                  newPool(t("new-participant"), t("main-lane")),
                ],
              };
            })
          }
        >
          {t("add-pool")}
        </button>
      )}
    </section>
  );
}
