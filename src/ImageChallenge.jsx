import {useEffect, useState} from "react";

const siteKey = "6Le86kkuAAAAAOAHhxd2HW_8jceLNj5rdHfBSdo4";

const recaptchaReady = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/enterprise.js?render=${siteKey}&hl=iw`;
    script.onload = () => window.grecaptcha.enterprise.ready(resolve);
    script.onerror = reject;
    document.head.appendChild(script);
});

export default function ImageChallenge({onToken}) {
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function showChallenge() {
            await recaptchaReady;
            if (!active) return;

            const token = await window.grecaptcha.enterprise.execute(siteKey, {action: "classroom_demo"});
            if (!active || !token) return;

            try {
                await onToken(token);
            } catch {
                if (active) setError("שליחת הטוקן לשרת נכשלה.");
            }
        }

        showChallenge().catch(() => {
            if (active) setError("האתגר לא הושלם. אפשר לרענן את הדף כדי לנסות שוב.");
        });
        return () => { active = false; };
    }, [onToken]);

    return error ? <p dir="rtl" role="alert">{error}</p> : null;
}
