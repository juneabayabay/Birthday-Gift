import { defineConfig, loadEnv, type Connect, type Plugin } from "vite";
import { handleBirthday, handleUnlock } from "./server/unlock.mjs";

function giftUnlock(): Plugin {
  const attach = (middlewares: Connect.Server, mode: string) => {
    const env = loadEnv(mode, process.cwd(), "");
    middlewares.use((req, res, next) => {
      const path = req.url?.split("?")[0];
      const fail = () => {
        if (!res.headersSent) {
          res.writeHead(500, { "Content-Type": "application/json", "Cache-Control": "no-store" });
          res.end(JSON.stringify({ ok: false }));
        }
      };
      if (path === "/api/birthday") {
        handleBirthday(req, res, {
          birthday: env.GIFT_BIRTHDAY ?? "",
          limit: env.GIFT_ATTEMPT_LIMIT,
          lockoutHours: env.GIFT_LOCKOUT_HOURS,
        }).catch(fail);
        return;
      }
      if (path !== "/api/unlock") {
        next();
        return;
      }
      handleUnlock(req, res, {
        secret: env.GIFT_PASSWORD ?? "",
        limit: env.GIFT_ATTEMPT_LIMIT,
        lockoutHours: env.GIFT_LOCKOUT_HOURS,
      }).catch(fail);
    });
  };

  return {
    name: "gift-unlock",
    configureServer(server) {
      attach(server.middlewares, server.config.mode);
    },
    configurePreviewServer(server) {
      attach(server.middlewares, "production");
    },
  };
}

export default defineConfig({
  plugins: [giftUnlock()],
  server: {
    port: 5173,
    strictPort: true,
  },
});
