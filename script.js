
document.addEventListener('DOMContentLoaded', () => {
    
    const navButtons = document.querySelectorAll('.nav-button');
    let allData = []; 
    
   
    const previousTextMap = {
        'daily': 'Yesterday',
        'weekly': 'Last Week',
        'monthly': 'Last Month'
    };

  
    async function fetchData() {
        try {
            const response = await fetch('data.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            allData = await response.json();
            
          
            updateDashboard('weekly');

        } catch (error) {
            console.error("Could not fetch data:", error);
        }
    }

    /**
     
     * @param {string} timeframe -
     */
    function updateDashboard(timeframe) {
        
        const previousLabel = previousTextMap[timeframe];

        allData.forEach(activity => {
           
            const activityClass = activity.title.toLowerCase().replace(' ', '-');
            
          
            const card = document.querySelector(`.stat-card[data-activity="${activityClass}"]`);
            
            if (card) {
                const currentEl = card.querySelector('.current-hours');
                const previousEl = card.querySelector('.previous-hours');
                
                
                const timeData = activity.timeframes[timeframe];
                
               
                currentEl.innerText = `${timeData.current}hrs`;
                previousEl.innerText = `${previousLabel} - ${timeData.previous}hrs`;
            }
        });
    }

    
    function handleNavClick(event) {
       
        navButtons.forEach(button => {
            button.classList.remove('active');
        });
        
       
        const clickedButton = event.currentTarget;
        clickedButton.classList.add('active');
        
       
        const selectedTimeframe = clickedButton.dataset.timeframe;
        
        
        updateDashboard(selectedTimeframe);
    }

    
    navButtons.forEach(button => {
        button.addEventListener('click', handleNavClick);
    });

    
    fetchData();

});