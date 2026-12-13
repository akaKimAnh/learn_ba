import { useState } from "react";
import { useLanguage } from "../../app/language";
import { mockRequest, type Method } from "../../core/mockApi";
import { download } from "../../core/export";
import contract from "../../content/api-lab.openapi.json";

export function ApiLab() {
  const { t } = useLanguage();
  const [method, setMethod] = useState<Method>("GET");
  const [path, setPath] = useState("/menu");
  const [token, setToken] = useState("");
  const [body, setBody] = useState('{"itemId":"tea-01","quantity":1}');
  const [orders, setOrders] = useState<Parameters<typeof mockRequest>[1]>([]);
  const [result, setResult] = useState<ReturnType<typeof mockRequest>>();
  return (
    <section className="panel">
      <h1>{t("api-lab")}</h1>
      <p>{t("an-api-is-an-agreement-for-two-programs")}</p>
      <details>
        <summary>{t("download-api-contract")}</summary>
        <p>{t("api-contract-note")}</p>
        <button
          onClick={() =>
            download(
              "ba-with-love-openapi.json",
              JSON.stringify(contract, null, 2),
              "application/json",
            )
          }
        >
          {t("download-api-contract")}
        </button>
      </details>
      <details open>
        <summary>{t("try-these-three-steps")}</summary>
        <ol>
          <li>{t("send-get-menu-to-read-the-sample-menu")}</li>
          <li>{t("send-post-orders-with-the-sample-body-try")}</li>
          <li>{t("set-quantity-to-0-compare-the-422-response")}</li>
        </ol>
      </details>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const response = mockRequest(
            { method, path: path.trim(), token: token.trim(), body },
            orders,
          );
          setResult(response);
          setOrders(response.orders);
        }}
      >
        <div className="split">
          <label>
            {t("method")}
            <select
              value={method}
              onChange={(event) => setMethod(event.target.value as Method)}
            >
              <option>GET</option>
              <option>POST</option>
            </select>
          </label>
          <label>
            {t("path")}
            <input
              value={path}
              onChange={(event) => setPath(event.target.value)}
              required
            />
          </label>
        </div>
        <label>
          Authorization
          <input
            value={token}
            onChange={(event) => setToken(event.target.value)}
            placeholder="Bearer demo-tea"
          />
        </label>
        {method === "POST" && (
          <label>
            {t("request-body-json")}
            <textarea
              rows={4}
              value={body}
              onChange={(event) => setBody(event.target.value)}
            />
          </label>
        )}
        <div className="actions">
          <button className="primary">{t("send-request")}</button>
          <button
            type="button"
            onClick={() => {
              setOrders([]);
              setResult(undefined);
            }}
          >
            {t("reset-sample-data")}
          </button>
        </div>
      </form>
      {result && (
        <section className="inset" aria-live="polite">
          <h2>
            {t("response")} · {result.status}
          </h2>
          <pre>
            Content-Type: application/json{"\n\n"}
            {JSON.stringify(result.data, null, 2)}
          </pre>
        </section>
      )}
    </section>
  );
}
