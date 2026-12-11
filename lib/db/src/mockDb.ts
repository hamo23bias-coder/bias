import { getTableName, getTableColumns, type Table } from "drizzle-orm";

type Row = Record<string, any>;

const stores: Record<string, Row[]> = {
  admin_users: [],
  portfolio_items: [
    {
      id: 1,
      title: "لوحة تحليلات المبيعات الذكية",
      description: "نظام تحليلات متكامل باستخدام Power BI و Python لتتبع مؤشرات الأداء والتنبؤ بالمبيعات بدقة عالية.",
      category: "analytics",
      tags: ["Power BI", "Python", "SQL"],
      imageUrl: "",
      featured: true,
      clientName: "شركة النخبة للتجارة",
      year: 2025,
      createdAt: new Date("2025-02-10T10:00:00Z"),
    },
    {
      id: 2,
      title: "مساعد خدمة العملاء بالذكاء الاصطناعي",
      description: "روبوت محادثة ذكي مدمج مع قاعدة بيانات الشركة للرد الفوري على استفسارات العملاء باللغتين العربية والإنجليزية.",
      category: "ai",
      tags: ["AI Agents", "TypeScript", "API"],
      imageUrl: "",
      featured: true,
      clientName: "منصة أفق الرقمية",
      year: 2025,
      createdAt: new Date("2025-03-01T10:00:00Z"),
    },
    {
      id: 3,
      title: "منصة إدارة الطلبات والتقارير",
      description: "تطبيق ويب متكامل لإدارة العملاء والمشاريع مع تقارير آلية وتكامل مع البريد الإلكتروني.",
      category: "web",
      tags: ["React", "Node.js", "PostgreSQL"],
      imageUrl: "",
      featured: false,
      clientName: "مجموعة رواد الأعمال",
      year: 2024,
      createdAt: new Date("2024-11-15T10:00:00Z"),
    },
  ],
  blog_posts: [
    {
      id: 1,
      title: "كيف تبني لوحة تحكم تحليلات فعالة لقرارات أسرع",
      slug: "effective-analytics-dashboard",
      excerpt: "دليل عملي لاختيار مؤشرات الأداء الصحيحة وتصميم لوحة بيانات واضحة تدعم اتخاذ القرار.",
      content: "تعتمد الشركات الحديثة على البيانات لاتخاذ قرارات سريعة ودقيقة. في هذا المقال نستعرض أهم المبادئ لبناء لوحات تحكم عملية تربط بين الأرقام والأهداف التشغيلية.",
      coverImageUrl: null,
      author: "Bias Tech",
      tags: ["Analytics", "Power BI", "Data"],
      published: true,
      publishedAt: new Date("2025-02-15T12:00:00Z"),
      createdAt: new Date("2025-02-15T12:00:00Z"),
      updatedAt: new Date("2025-02-15T12:00:00Z"),
    },
  ],
  project_requests: [],
  page_views: [],
  api_keys: [],
};

const nextIds: Record<string, number> = {
  admin_users: 1,
  portfolio_items: 4,
  blog_posts: 2,
  project_requests: 1,
  page_views: 1,
  api_keys: 1,
};

function getColToPropMap(table: Table): Map<string, string> {
  const map = new Map<string, string>();
  const cols = getTableColumns(table);
  for (const [prop, col] of Object.entries(cols)) {
    if (col && typeof col === "object" && "name" in col) {
      map.set((col as { name: string }).name, prop);
    }
  }
  return map;
}

function resolveProp(col: unknown, colMap: Map<string, string>): string | null {
  if (!col || typeof col !== "object") return null;
  const c = col as { name?: string };
  if (c.name && colMap.has(c.name)) {
    return colMap.get(c.name)!;
  }
  return c.name ?? null;
}

function matchesCondition(row: Row, cond: unknown, colMap: Map<string, string>): boolean {
  if (!cond || typeof cond !== "object") return true;
  const chunks = (cond as { queryChunks?: unknown[] }).queryChunks;
  if (!Array.isArray(chunks)) return true;

  // Check if this is a compound `and(...)` or `or(...)`
  // Drizzle wraps `and(a, b)` as chunks containing '(' , a , ' and ' , b , ')'
  const flatStrings = chunks
    .filter((c): c is { value: string[] } => Boolean(c && typeof c === "object" && "value" in c && Array.isArray((c as any).value)))
    .map((c) => c.value.join(""));

  const hasSubSql = chunks.some(
    (c) => c && typeof c === "object" && "queryChunks" in c && Array.isArray((c as any).queryChunks),
  );

  if (hasSubSql) {
    const joined = flatStrings.join(" ").toLowerCase();
    const subResults = chunks
      .filter((c) => c && typeof c === "object" && "queryChunks" in c)
      .map((sub) => matchesCondition(row, sub, colMap));
    if (joined.includes(" or ")) {
      return subResults.some(Boolean);
    }
    return subResults.every(Boolean);
  }

  // Leaf binary comparison: [column, StringChunk(" = "), Param(value)] or [columnA, StringChunk(" < "), columnB]
  let colProp: string | null = null;
  let rightColProp: string | null = null;
  let op = "";
  let val: unknown = undefined;
  let hasVal = false;

  for (const chunk of chunks) {
    if (!chunk || typeof chunk !== "object") continue;
    if ("name" in chunk && "table" in chunk) {
      if (!colProp) {
        colProp = resolveProp(chunk, colMap);
      } else {
        rightColProp = resolveProp(chunk, colMap);
      }
    } else if ("value" in chunk && Array.isArray((chunk as any).value)) {
      op += (chunk as { value: string[] }).value.join("");
    } else if ("value" in chunk && !Array.isArray((chunk as any).value)) {
      val = (chunk as { value: unknown }).value;
      hasVal = true;
    }
  }

  if (!colProp) return true;
  const rowVal = row[colProp];
  const normOp = op.trim().toLowerCase();

  if (!hasVal && rightColProp) {
    val = row[rightColProp];
    hasVal = true;
  }

  if (!hasVal) {
    if (normOp.includes("is null")) return rowVal == null;
    if (normOp.includes("is not null")) return rowVal != null;
    return true;
  }

  const cmpA: any = rowVal instanceof Date ? rowVal.getTime() : rowVal;
  const cmpB: any = val instanceof Date ? val.getTime() : val;

  if (normOp.includes(">=")) return cmpA >= cmpB;
  if (normOp.includes("<=")) return cmpA <= cmpB;
  if (normOp.includes("<>") || normOp.includes("!=")) return cmpA !== cmpB;
  if (normOp.includes(">")) return cmpA > cmpB;
  if (normOp.includes("<")) return cmpA < cmpB;
  if (normOp.includes("=")) return cmpA === cmpB;

  return true;
}

function getOrderComparator(orderClauses: unknown[], colMap: Map<string, string>) {
  return (a: Row, b: Row): number => {
    for (const clause of orderClauses) {
      if (!clause || typeof clause !== "object") continue;
      const chunks = (clause as { queryChunks?: unknown[] }).queryChunks;
      if (!Array.isArray(chunks)) continue;

      let prop: string | null = null;
      let isDesc = false;
      for (const ch of chunks) {
        if (!ch || typeof ch !== "object") continue;
        if ("name" in ch && "table" in ch) {
          prop = resolveProp(ch, colMap);
        } else if ("value" in ch && Array.isArray((ch as any).value)) {
          const s = (ch as { value: string[] }).value.join("").toLowerCase();
          if (s.includes("desc")) isDesc = true;
        }
      }

      if (!prop) continue;
      const av = a[prop] instanceof Date ? a[prop].getTime() : (a[prop] ?? 0);
      const bv = b[prop] instanceof Date ? b[prop].getTime() : (b[prop] ?? 0);
      if (av === bv) continue;
      const cmp = av < bv ? -1 : 1;
      return isDesc ? -cmp : cmp;
    }
    return 0;
  };
}

function makeThenable<T>(executor: () => Promise<T>) {
  return {
    then(onFulfilled?: (v: T) => unknown, onRejected?: (e: unknown) => unknown) {
      return executor().then(onFulfilled, onRejected);
    },
  };
}

function evaluateAggregate(sel: unknown, rows: Row[], colMap: Map<string, string>): unknown {
  if (!sel || typeof sel !== "object" || !("queryChunks" in sel)) {
    const prop = resolveProp(sel, colMap);
    return prop ? rows[0]?.[prop] : rows.length;
  }
  const chunks = (sel as { queryChunks?: unknown[] }).queryChunks;
  if (!Array.isArray(chunks)) return rows.length;

  let text = "";
  let targetProp: string | null = null;
  for (const ch of chunks) {
    if (!ch || typeof ch !== "object") continue;
    if ("value" in ch && Array.isArray((ch as any).value)) {
      text += (ch as { value: string[] }).value.join("").toLowerCase();
    } else if ("name" in ch && "table" in ch) {
      targetProp = resolveProp(ch, colMap);
    }
  }

  if (text.includes("count") && text.includes("distinct") && targetProp) {
    const distinct = new Set<unknown>();
    for (const r of rows) {
      const val = r[targetProp];
      if (val !== null && val !== undefined) {
        distinct.add(val);
      }
    }
    return distinct.size;
  }

  return rows.length;
}

export function createMockDb() {
  return {
    select(fields?: Record<string, unknown>) {
      return {
        from(table: Table) {
          const tableName = getTableName(table);
          const colMap = getColToPropMap(table);
          let whereCond: unknown = null;
          let groupCols: unknown[] = [];
          let orderClauses: unknown[] = [];
          let limitCount: number | null = null;

          const execute = async (): Promise<Row[]> => {
            const rows = (stores[tableName] ?? []).filter((r) =>
              whereCond ? matchesCondition(r, whereCond, colMap) : true,
            );

            if (groupCols.length > 0 && fields) {
              const groupProps = groupCols
                .map((g) => resolveProp(g, colMap))
                .filter((p): p is string => Boolean(p));

              const buckets = new Map<string, Row[]>();
              for (const row of rows) {
                const key = JSON.stringify(groupProps.map((p) => row[p]));
                if (!buckets.has(key)) buckets.set(key, []);
                buckets.get(key)!.push(row);
              }

              const result: Row[] = [];
              for (const groupRows of buckets.values()) {
                const out: Row = {};
                for (const [alias, sel] of Object.entries(fields)) {
                  const prop = resolveProp(sel, colMap);
                  if (prop) {
                    out[alias] = groupRows[0][prop];
                  } else {
                    out[alias] = groupRows.length;
                  }
                }
                result.push(out);
              }

              // Sort grouped result by count desc if orderClauses includes sql`cnt`
              if (orderClauses.length > 0) {
                result.sort((a, b) => (b.cnt ?? b.count ?? 0) - (a.cnt ?? a.count ?? 0));
              }
              return limitCount !== null ? result.slice(0, limitCount) : result;
            }

            if (fields) {
              const isAggregate = Object.values(fields).some((v) => {
                if (!v || typeof v !== "object") return false;
                if ("name" in v && "table" in v) return false;
                return true;
              });

              if (isAggregate) {
                const out: Row = {};
                for (const [alias, sel] of Object.entries(fields)) {
                  out[alias] = evaluateAggregate(sel, rows, colMap);
                }
                return [out];
              }
            }

            let out = rows.map((r) => {
              if (!fields) return { ...r };
              const projected: Row = {};
              for (const [alias, sel] of Object.entries(fields)) {
                const prop = resolveProp(sel, colMap);
                projected[alias] = prop ? r[prop] : undefined;
              }
              return projected;
            });

            if (orderClauses.length > 0) {
              out.sort(getOrderComparator(orderClauses, colMap));
            }
            if (limitCount !== null) {
              out = out.slice(0, limitCount);
            }
            return out;
          };

          const chain: any = {
            where(cond: unknown) {
              whereCond = cond;
              return chain;
            },
            groupBy(...cols: unknown[]) {
              groupCols = cols;
              return chain;
            },
            orderBy(...clauses: unknown[]) {
              orderClauses = clauses;
              return chain;
            },
            limit(n: number) {
              limitCount = n;
              return chain;
            },
            ...makeThenable(execute),
          };
          return chain;
        },
      };
    },

    insert(table: Table) {
      const tableName = getTableName(table);
      return {
        values(data: Row | Row[]) {
          const items = Array.isArray(data) ? data : [data];
          const execute = async (): Promise<Row[]> => {
            if (!stores[tableName]) stores[tableName] = [];
            if (!nextIds[tableName]) nextIds[tableName] = 1;
            const now = new Date();
            const inserted = items.map((item) => {
              const record: Row = {
                id: nextIds[tableName]++,
                createdAt: now,
                updatedAt: now,
                ...(tableName === "project_requests" ? { status: "new", notes: null } : {}),
                ...(tableName === "api_keys" ? { usageCount: 0, active: true, lastUsedAt: null } : {}),
                ...(tableName === "portfolio_items" ? { tags: [], featured: false } : {}),
                ...(tableName === "blog_posts" ? { tags: [], published: false } : {}),
                ...item,
              };
              stores[tableName].push(record);
              return { ...record };
            });
            return inserted;
          };
          return {
            returning() {
              return makeThenable(execute);
            },
            ...makeThenable(execute),
          };
        },
      };
    },

    update(table: Table) {
      const tableName = getTableName(table);
      const colMap = getColToPropMap(table);
      const resolveUpdateField = (value: unknown, row: Row): unknown => {
        if (!value || typeof value !== "object" || !("queryChunks" in value)) {
          return value;
        }
        const chunks = (value as { queryChunks?: unknown[] }).queryChunks;
        if (!Array.isArray(chunks)) return value;

        let targetProp: string | null = null;
        let exprText = "";
        for (const chunk of chunks) {
          if (!chunk || typeof chunk !== "object") continue;
          if ("name" in chunk && "table" in chunk) {
            targetProp = resolveProp(chunk, colMap);
          } else if ("value" in chunk && Array.isArray((chunk as any).value)) {
            exprText += (chunk as { value: string[] }).value.join("");
          }
        }
        if (!targetProp) return value;
        const current = Number(row[targetProp] ?? 0);
        const normExpr = exprText.trim();
        const addMatch = /\+\s*(\d+)/.exec(normExpr);
        if (addMatch) {
          return current + Number(addMatch[1]);
        }
        const subMatch = /-\s*(\d+)/.exec(normExpr);
        if (subMatch) {
          const nextVal = current - Number(subMatch[1]);
          return normExpr.toUpperCase().includes("GREATEST")
            ? Math.max(nextVal, 0)
            : nextVal;
        }
        return value;
      };

      return {
        set(updates: Row) {
          let whereCond: unknown = null;
          const execute = async (): Promise<Row[]> => {
            const rows = stores[tableName] ?? [];
            const updated: Row[] = [];
            const now = new Date();
            for (const row of rows) {
              if (!whereCond || matchesCondition(row, whereCond, colMap)) {
                const resolved: Row = {};
                for (const [k, v] of Object.entries(updates)) {
                  resolved[k] = resolveUpdateField(v, row);
                }
                Object.assign(row, resolved, { updatedAt: now });
                updated.push({ ...row });
              }
            }
            return updated;
          };
          const chain: any = {
            where(cond: unknown) {
              whereCond = cond;
              return chain;
            },
            returning() {
              return makeThenable(execute);
            },
            ...makeThenable(execute),
          };
          return chain;
        },
      };
    },

    delete(table: Table) {
      const tableName = getTableName(table);
      const colMap = getColToPropMap(table);
      let whereCond: unknown = null;
      const execute = async (): Promise<Row[]> => {
        const rows = stores[tableName] ?? [];
        const deleted: Row[] = [];
        const kept: Row[] = [];
        for (const row of rows) {
          if (!whereCond || matchesCondition(row, whereCond, colMap)) {
            deleted.push({ ...row });
          } else {
            kept.push(row);
          }
        }
        stores[tableName] = kept;
        return deleted;
      };
      const chain: any = {
        where(cond: unknown) {
          whereCond = cond;
          return chain;
        },
        returning() {
          return makeThenable(execute);
        },
        ...makeThenable(execute),
      };
      return chain;
    },
  };
}
