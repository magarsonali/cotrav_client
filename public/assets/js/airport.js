    //     const url = "https://demo.taxivaxi.com/api/flights/getAllAirports";
    //     const data = new FormData();
    //     data.append("access_token", "b12b2020dc8301efd5c47405d02f89b5");

    //     let airportData = []; // Store all airports

    //     // Fetch airport data from API using fetch
    //     function fetchAirports() {
    //         fetch(url, {
    //             method: "POST",
    //             body: data,
    //             headers: {
    //                 "Content-Type": "application/x-www-form-urlencoded"
    //             }
    //         })
    //         .then(response => response.json())
    //         .then(data => {
    //             airportData = data.response; // Store airport data
    //             console.log(airportData);
    //         })
    //         .catch(error => console.error("Error:", error));
    //     }

    //     // Function to filter and display airports in autocomplete list
    //     function autocomplete(searchQuery) {
    //         const autocompleteList = document.getElementById("autocomplete-list");
    //         autocompleteList.innerHTML = ""; // Clear any previous results

    //         if (!searchQuery) return; // Don't display if no input

    //         // Filter the airport data based on the search query
    //         const filteredData = airportData.filter(airport => 
    //             airport.airport_municipality.toLowerCase().includes(searchQuery.toLowerCase()) || 
    //             airport.airport_iata_code.toLowerCase().includes(searchQuery.toLowerCase())
    //         );

    //         // Populate the dropdown with filtered data
    //         filteredData.forEach(airport => {
    //             const optionDiv = document.createElement("div");
    //             optionDiv.textContent = `${airport.airport_municipality} / ${airport.airport_name} (${airport.airport_iata_code})`;
    //             optionDiv.addEventListener("click", function() {
    //                 document.getElementById("searchInput").value = optionDiv.textContent;
    //                 autocompleteList.innerHTML = ""; // Clear the list after selection
    //             });
    //             autocompleteList.appendChild(optionDiv);
    //         });
    //     }

    //     // Event listener for search input
    //     document.getElementById("searchInput").addEventListener("input", function() {
    //         const searchQuery = this.value;
    //         autocomplete(searchQuery);
    //     });

    // setTimeout(()=>{
    //     alert('hwk')
    // }, 100)