import { useState } from "react";
import { toast } from "sonner";

import UsernameInput from "./UsernameInput";
import AnimatedVS from "./AnimatedVS";
import ModeSelector from "./ModeSelector";
import CompareButton from "./CompareButton";

import { compareProfiles } from "../../services/api";

const CompareForm = ({
    setCompareResult,
    playBattleAnimation,
    revealWinner,
}) => {
    const [username1, setUsername1] = useState("");
    const [username2, setUsername2] = useState("");
    const [preview1, setPreview1] = useState(null);
    const [preview2, setPreview2] = useState(null);
    const [mode, setMode] = useState("ai_judge");
    const [loading, setLoading] = useState(false);

    const handleCompare = async () => {
        if (!username1.trim() || !username2.trim()) {
            toast.warning("Please enter both usernames.");
            return;
        }

        try {
            setLoading(true);

            // Backend request + battle animation run together
            const comparePromise = compareProfiles({
                username1,
                username2,
                mode,
            });

            const animationPromise = playBattleAnimation();

            const [data] = await Promise.all([
                comparePromise,
                animationPromise,
            ]);

            setCompareResult(data);

            revealWinner();

            toast.success("Battle completed!");
        } catch (error) {
            console.error(error);
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-5xl rounded-3xl border border-zinc-800 bg-zinc-900/60 p-10 shadow-2xl backdrop-blur-xl">

            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_auto_1fr]">

               <UsernameInput
                    label="Username 1"
                    placeholder="Enter LeetCode Username"
                    value={username1}
                    onChange={(e) => setUsername1(e.target.value)}
                    preview={preview1}
                />

                <AnimatedVS />
                <UsernameInput
                    label="Username 2"
                    placeholder="Enter LeetCode Username"
                    value={username2}
                    onChange={(e) => setUsername2(e.target.value)}
                    preview={preview2}
                />

            </div>

            <div className="mt-10">

                <ModeSelector
                    value={mode}
                    onChange={setMode}
                />

            </div>

            <div className="mt-10 flex justify-center">

                <CompareButton
                    loading={loading}
                    onClick={handleCompare}
                />

            </div>

        </div>
    );
};

export default CompareForm;