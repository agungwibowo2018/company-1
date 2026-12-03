import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export interface VisionMission {
  id: string;
  type: "vision" | "mission";
  order_num: number;
  title: string;
  description: string;
  icon_name?: string;
  tone?: string;
  lang: "id" | "en";
  created_at: string;
  updated_at: string;
}

export function useVisionMission(lang: "id" | "en") {
  const [data, setData] = useState<VisionMission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const { data: result, error: fetchError } = await supabase
          .from("vision_mission")
          .select("*")
          .eq("lang", lang)
          .order("order_num", { ascending: true });

        if (fetchError) throw fetchError;
        setData(result || []);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [lang]);

  return { data, loading, error };
}

export function useVisionMissionByType(type: "vision" | "mission", lang: "id" | "en") {
  const { data, loading, error } = useVisionMission(lang);
  const filtered = data.filter((item) => item.type === type);
  return { data: filtered, loading, error };
}