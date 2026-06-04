document.addEventListener("DOMContentLoaded", () => {
    
    // DYNAMIC SYSTEM COMPILER SIMULATION
    const runtimeTrigger = document.getElementById("runtime-trigger");
    
    if (runtimeTrigger) {
        runtimeTrigger.addEventListener("click", () => {
            const parent = runtimeTrigger.parentElement;
            runtimeTrigger.innerHTML = `<i class="fa-solid fa-gear animate-spin mr-2"></i> KERNEL_COMPILING...`;
            runtimeTrigger.style.borderColor = "#00cc52";
            runtimeTrigger.style.color = "#00cc52";

            setTimeout(() => {
                const dependencyNode = document.createElement("div");
                dependencyNode.className = "p-2 bg-neutral-50 border border-neutral-100 flex justify-between items-center text-xs text-[#00cc52] font-bold";
                dependencyNode.innerHTML = "<span>&gt; AI_NEURAL_NET_LIB</span> <span>LINKED</span>";
                
                parent.insertBefore(dependencyNode, runtimeTrigger);
                runtimeTrigger.innerHTML = "[COMPILE_COMPLETE]";
                runtimeTrigger.style.pointerEvents = "none";
                runtimeTrigger.style.opacity = "0.4";
            }, 1200);
        });
    }
});