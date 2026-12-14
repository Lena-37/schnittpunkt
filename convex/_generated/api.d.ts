/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as abo from "../abo.js";
import type * as aufraeumen from "../aufraeumen.js";
import type * as auth from "../auth.js";
import type * as buchen from "../buchen.js";
import type * as crons from "../crons.js";
import type * as http from "../http.js";
import type * as kalender from "../kalender.js";
import type * as kuendigung from "../kuendigung.js";
import type * as lib_auth from "../lib/auth.js";
import type * as lib_kundenMail from "../lib/kundenMail.js";
import type * as lib_telefon from "../lib/telefon.js";
import type * as lib_termine from "../lib/termine.js";
import type * as lib_zeit from "../lib/zeit.js";
import type * as openingHours from "../openingHours.js";
import type * as salons from "../salons.js";
import type * as services from "../services.js";
import type * as termin from "../termin.js";
import type * as users from "../users.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  abo: typeof abo;
  aufraeumen: typeof aufraeumen;
  auth: typeof auth;
  buchen: typeof buchen;
  crons: typeof crons;
  http: typeof http;
  kalender: typeof kalender;
  kuendigung: typeof kuendigung;
  "lib/auth": typeof lib_auth;
  "lib/kundenMail": typeof lib_kundenMail;
  "lib/telefon": typeof lib_telefon;
  "lib/termine": typeof lib_termine;
  "lib/zeit": typeof lib_zeit;
  openingHours: typeof openingHours;
  salons: typeof salons;
  services: typeof services;
  termin: typeof termin;
  users: typeof users;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {
  auth: import("@convex-dev/auth/_generated/component.js").ComponentApi<"auth">;
  authEmail: import("@convex-dev/auth/components/email/_generated/component.js").ComponentApi<"authEmail">;
  resend: import("@convex-dev/resend/_generated/component.js").ComponentApi<"resend">;
};
