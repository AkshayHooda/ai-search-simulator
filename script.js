document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const aiOverview = document.getElementById('aiOverview');
    const loader = document.getElementById('loader');
    const aiText = document.getElementById('aiText');
    const aiSources = document.getElementById('aiSources');
    const traditionalResults = document.getElementById('traditionalResults');

    const handleSearch = () => {
        const query = searchInput.value.trim();
        if (!query) return;

        // Hide old results, show AI overview block with loader
        aiOverview.classList.remove('hidden');
        traditionalResults.classList.add('hidden');
        loader.classList.remove('hidden');
        aiText.innerHTML = '';
        aiSources.classList.add('hidden');

        // Simulate API call delay
        setTimeout(() => {
            loader.classList.add('hidden');
            
            // Generic dynamic response
            const responseText = `When searching for "<strong>${query}</strong>", users typically want to understand the best options available in the market. \n\nExperts suggest looking for FCA-regulated firms that offer transparent fee structures, whole-of-market access, and specialized advice tailored to personal financial circumstances. Make sure to check their independent reviews and credentials before proceeding.`;
            
            typeWriterEffect(responseText, aiText, () => {
                aiSources.classList.remove('hidden');
                setTimeout(() => {
                    traditionalResults.classList.remove('hidden');
                }, 500);
            });

        }, 1500);
    };

    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    const typeWriterEffect = (text, element, callback) => {
        let i = 0;
        const speed = 15; // ms per char
        
        // Handling HTML tags simple approach for this demo
        element.innerHTML = text; 
        // A real typewriter effect dealing with HTML is complex. 
        // For visual brevity here, we will just fade it in or do a simpler text-only typewriter if needed.
        // But let's keep it simple: just show text to simulate it finishing generation instantly after load.
        
        // We'll actually implement a basic letter-by-letter just for text nodes
        // Since we have a <strong> tag, we will just use innerHTML for now to look good instantly.
        element.style.opacity = 0;
        element.innerHTML = text.replace(/\n/g, '<br>');
        
        let opacity = 0;
        let fadeInterval = setInterval(() => {
            opacity += 0.1;
            element.style.opacity = opacity;
            if(opacity >= 1) {
                clearInterval(fadeInterval);
                if(callback) callback();
            }
        }, 50);
    };
});
