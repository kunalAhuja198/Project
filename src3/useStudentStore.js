
import { useState, useCallback } from "react";
import { supabase } from "./supabaseClient";

export function useStudentStore() {

    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(false);

    // GET RECORDS
    const getRecords = useCallback(async () => {
        try {
            setLoading(true);

            const { data, error } = await supabase
                .from("students")
                .select("*")
                .order("id", { ascending: true });

            if (error) {
                console.log(error.message);
                return;
            }

            setStudents(data || []);

        } catch (error) {
            console.log(error.message);
        } finally {
            setLoading(false);
        }
    }, []);

    // ADD RECORD
    const addRecord = async (student) => {
        const { data, error } = await supabase
            .from("students")
            .insert([student])
            .select();

        if (error) {
            console.log(error.message);
            return false;
        }

        setStudents((prev) => [...prev, ...data]);
        return true;
    };

    // UPDATE RECORD
    const updateRecord = async (id, student) => {
        const { data, error } = await supabase
            .from("students")
            .update(student)
            .eq("id", id)
            .select();

        if (error) {
            console.log(error.message);
            return false;
        }

        setStudents((prev) =>
            prev.map((item) =>
                item.id === id ? data[0] : item
            )
        );

        return true;
    };

    // DELETE RECORD
    const deleteRecord = async (id) => {
        const { error } = await supabase
            .from("students")
            .delete()
            .eq("id", id);

        if (error) {
            console.log(error.message);
            return false;
        }

        setStudents((prev) =>
            prev.filter((student) => student.id !== id)
        );

        return true;
    };

    return {
        students,
        loading,
        getRecords,
        addRecord,
        updateRecord,
        deleteRecord
    };
}
