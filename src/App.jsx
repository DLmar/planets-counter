import { useMemo, useState } from "react";
import "./App.css";
import { planets, moons } from "./utils/solarSystemData.js";

function App() {
    const [selectedMoons, setSelectedMoons] = useState(new Set());

    const toggleMoon = (id) => {
        setSelectedMoons((prev) => {
            const next = new Set(prev);

            if (next.has(id)) next.delete(id);
            else next.add(id);

            return next;
        });
    };

    const moonCountByPlanet = useMemo(() => {
        const map = {};

        for (const moon of moons) {
            if (selectedMoons.has(moon.id)) {
                map[moon.planetId] = (map[moon.planetId] || 0) + 1;
            }
        }

        return map;
    }, [selectedMoons]);

    return (
        <>
            {planets.map((planet) => {
                const count = moonCountByPlanet[planet.id] || 0;

                return (
                    <div className="wrap" key={planet.id}>
                        <div className="planet">
                            {planet.title} {count > 0 && count}
                            {Array.from({ length: count }).map((_, i) => (
                                <span
                                    key={i}
                                    className="ring"
                                    style={{
                                        inset: `-${8 + i * 10}px`,
                                    }}
                                />
                            ))}
                        </div>

                        {moons
                            .filter((moon) => moon.planetId === planet.id)
                            .map((moon) => (
                                <div
                                    key={moon.id}
                                    className={`moon ${selectedMoons.has(moon.id) ? "active" : ""}`}
                                    onClick={() => toggleMoon(moon.id)}
                                >
                                    {moon.title}
                                </div>
                            ))}
                    </div>
                );
            })}
        </>
    );
}

export default App;
