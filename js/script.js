//#region --------------------VARIABLES-----------------------
// PlaceHolder
const placeHolderDescription = "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos."
const placeHolderMemberImage = "images/man-avatar.png";//https://thispersondoesnotexist.com/random-person.jpeg";
//const placeHolderPlantContainerImage = "images/plant-container.png";


// String Translations
const difficultyLevelStringList = ["Beginner", "Moderate", "Expert"]
const containerTypeStringList = ["Plastic", "Clay", "Ceramic","Wood", "Concrete"]
const workshopTypeStringList = ["Research", "Volunteer", "Hands-on","Guest Appearance", "Career Fair"]

// Plants
const plantImagePath = "images/plants/";

const plantList = [
    {  
		name: "Admiral Semmes Azalea", 
		difficultyLevel: 1 ,
		sunlightLevel: 0, 
		containerIndexList: [0, 1], 
		description: 'A very heat tolerant azalea that produces clusters of rich yellow fragrant flowers of outstanding substance. Deciduous azaleas bloom best if they receive several hours of morning sunlight and are planted in fertile, well drained, slightly acid soils. Remove old heavy canes to help invigorate old plants. ',
		imageUrl: 'https://www.onlineplantguide.com/Image%20Library/R/6775.jpg'
	},

	{  
		name: "Lady Palm", 
		difficultyLevel: 2 ,
		sunlightLevel: 0, 
		containerIndexList: [0, 1], 
		description: 'Normally grows in clumps with multiple. bamboo-like canes with crowns of fan-shaped fronds. This palm makes an outstanding indoor specimen plant. Female flowers are pink-salmonish not yellow or tan as is given in some sources and the photo here confirms.',
		imageUrl: 'https://www.onlineplantguide.com/Image%20Library/R/6763.jpg'
		
	},

	{  
		name: "Home Run Rose", 
		difficultyLevel: 0 ,
		sunlightLevel: 0, 
		containerIndexList: [0, 2], 
		description: 'This is an outstanding shrub rose that is reported to do very well in hot humid landscapes and is reported to be quite tolerant of powdery mildew. This is a relative of the popular Knock Out roses.',
		imageUrl: 'https://www.onlineplantguide.com/Image%20Library/R/7081.jpg'	
	},

	{  
		name: "Aloe mutabilis", 
		difficultyLevel: 0 ,
		sunlightLevel: 0, 
		containerIndexList: [0, 3], 
		description: 'Red buds that open into yellow flowers are found on this drought tolerant aloe. Can withstand long periods of drought, but will grow and flower better when soils is slightly moist during the growing season. Flowers attract hummingbirds and bees. U&se in containers and as bold clumps in the landscape. Frost will damage the foliage. Orange buds and yellow buds are found of this winter blooming aloe. ',
		imageUrl: 'https://www.onlineplantguide.com/Image%20Library/A/15886.jpg'	
	},

	{  
		name: "Bougainvillea spectabilis", 
		difficultyLevel: 0 ,
		sunlightLevel: 0, 
		containerIndexList: [0, 1], 
		description: 'Flowers (bracts) present most of the year. Many varieties and colors available. Aphids, snails, slugs, and caterpillars are insect pests. A relatively recent introduction, bougainvillea looper, is now a significant pest in California. Keep soil moderately dry and plants in full sunlight. ',
		imageUrl: 'https://www.onlineplantguide.com/Image%20Library/B/1721.jpg'	
	},

	{
		name: "Name", 
		difficultyLevel: 0 ,
		sunlightLevel: 1, 
		containerIndexList: [0], 
		description: '',
		imageUrl:'https://www.onlineplantguide.com/Image%20Library/B/1721.jpg'	
	},

	{
		name: "Weeping Yaupon", 
		difficultyLevel: 0 ,
		sunlightLevel: 1, 
		containerIndexList: [0], 
		description: 'This selection has upright, stiff, narrow form with loose, pendulous, and curved branches covered with dark green foliage. Insect, disease and deer resistance makes it a good landscape choice for accent, naturalisitc, topiaries and container plants. This is a female selection.',
		imageUrl:'https://www.onlineplantguide.com/Image%20Library/I/4230.jpg'	
	},

	{
		name: "Cardinal Holly", 
		difficultyLevel: 0 ,
		sunlightLevel: 1, 
		containerIndexList: [0], 
		description: 'This pyramidal shaped holly and limbs sweep gently toward the ground. The new leaves on this bold textured shrub are maroon colored. This female selection is a red holly hybrid.',
		imageUrl:'https://www.onlineplantguide.com/Image%20Library/I/4240.jpg'	
	},

	{
		name: "Blue Cap Sea Holly", 
		difficultyLevel: 0 ,
		sunlightLevel: 1, 
		containerIndexList: [0], 
		description: 'A sturdy plant that will tolerate hot, dry, conditions and grow where the soil is a bit salty. Makes a good container plant and attracts butterflies and birds. Used as a cut flower, in dried arrangements, and as mass plantings in the landscape. Clumps may be divided and transplanted in early spring.',
		imageUrl:'https://www.onlineplantguide.com/Image%20Library/E/15808.jpg'	
	},

	
	{
		name: "Purple Holly", 
		difficultyLevel: 0 ,
		sunlightLevel: 1, 
		containerIndexList: [0], 
		description: 'Generally a single trunked tree. Male and female plants must be grown if seeds are required. It is reported to have some medicinal qualities.',
		imageUrl:'https://www.onlineplantguide.com/Image%20Library/I/4215.jpg'	
	},

	{
		name: "Ming Fern", 
		difficultyLevel: 0 ,
		sunlightLevel: 1, 
		containerIndexList: [0], 
		description: 'Make good indoor plants. A tall growing species with woody stems that produce very fine textured foliage. Excellent container plant, but cannot tolerate freezes. Needs several hours of sunlight each day for best performance. Fertilize several times during the summer months.',
		imageUrl:'https://www.onlineplantguide.com/Image%20Library/A/1560.jpg'	
	},

	{
		name: "Red Hot Chinese Hibiscus", 
		difficultyLevel: 0 ,
		sunlightLevel: 1, 
		containerIndexList: [0], 
		description: 'This introduction is best known for its multiple colored foliage with leaves from green, to light pinky-red to deep red. This strong characteristic makes it a wonderful plant for color everyday in the garden during the warm season.',
		imageUrl:'https://www.onlineplantguide.com/Image%20Library/H/9530.jpg'	
	},

		
	{
		name: "Asian Bayberry", 
		difficultyLevel: 0 ,
		sunlightLevel: 1, 
		containerIndexList: [0], 
		description: 'Peviously known as Podocarpus nagi. Has grown in zone 8 for over 40 years without serious damage by cold. Plants are dioecious, but have never seen it in flower or fruit. Has a moderate, slow rate of growth. Has leathery, broad, dark green leaves on stiff branches. It works well when used as as a screen, hedge or strong accent plant. Provide some protection in zone 8.',
		imageUrl:'https://www.onlineplantguide.com/Image%20Library/N/5572.jpg'	
	},


	{
		name: "Bittersweet", 
		difficultyLevel: 0 ,
		sunlightLevel: 1, 
		containerIndexList: [0], 
		description: 'Berries used in decorations. Male and female flowers on seperate plants. Birds feed on the red seeds in fall. Best reserved for growth in the upper South. Bittersweet does not normally produce a heavy fruit set in the Lower South. This twining vine performs best in rather dry, sterile soils. In moist, fertile soils, there is a dominance of viny growth over fruit production, the main feature of this vine. This vine can girdle and kill plants that it uses for support.',
		imageUrl:'https://www.onlineplantguide.com/Image%20Library/C/2215.jpg'	
	},
	
	{
		name: "Bougainvillea", 
		difficultyLevel: 0 ,
		sunlightLevel: 1, 
		containerIndexList: [0], 
		description: 'Flowers (bracts) present most of the year. Many varieties and colors available. Aphids, snails, slugs, and caterpillars are insect pests. A relatively recent introduction, bougainvillea looper, is now a significant pest in California. Keep soil moderately dry and plants in full sunlight.',
		imageUrl:'https://www.onlineplantguide.com/Image%20Library/B/1721.jpg'	
	},


	{
		name: "Spanish Bluebell", 
		difficultyLevel: 0 ,
		sunlightLevel: 1, 
		containerIndexList: [0], 
		description: 'Are very good when naturalizes in the woodland garden. They may become somewhat ratty looking before they go dormant in late spring. For this reason they should not be planted where they are the in the spotlight, even though their spring bloom is pleasing and showy. Foliage stays green for only a short time after flowering.',
		imageUrl:'https://www.onlineplantguide.com/Image%20Library/H/9061.jpg'	
	},



	{
		name: "Bird of Paradise", 
		difficultyLevel: 0 ,
		sunlightLevel: 1, 
		containerIndexList: [0], 
		description: 'This is a clump-forming tropical perennial that produces large paddle-shaped leaves and prominent orange colored flowers on tall stalks above the foliage. This is a popular cutflower in the florist trade as well as cash and carry floral outlets. Provide full sunlight and a well drained soil. Plants must be protected from freezing temperatures if grown outdoors.',
		imageUrl:'https://www.onlineplantguide.com/Image%20Library/S/7676.jpg'	
	},
	{
		name: "Louisiana Sweet Orange", 
		difficultyLevel: 0 ,
		sunlightLevel: 1, 
		containerIndexList: [0], 
		description: '	Grows well in the home garden and fruit that are allowed to fully tree ripen have higher quality than those just yellow-orange when harvested. May have problems with leaf miners, white fly, scale, and sooty mold. Fertilize citrus in late winter or early spring. In recent years because of the mild winters growing citrus has been quite successful in locations where they could not have been grown in the past because of hard freezes.',
		imageUrl:'https://www.onlineplantguide.com/Plant-Details/571/'	
	},
	{
		name: "Tina's Crabapple", 
		difficultyLevel: 0 ,
		sunlightLevel: 1, 
		containerIndexList: [0], 
		description: 'This is a dwarf crabapple. In spring pink buds open into fragrant, white flowers followed by fruit which turns deep red in fall and winter.',
		imageUrl:'https://www.onlineplantguide.com/Image%20Library/M/5363.jpg'	
	},


	{
		name: "Boston Ivy", 
		difficultyLevel: 0 ,
		sunlightLevel: 99999999, 
		containerIndexList: [0], 
		description: 'Grown on structures such as wall, trellis, fence and arbors. Has nice autumn color with leaves turning reddish-purple and persisting into winter. Many species of birds eat the seeds and spread them over wide areas. Seeds germinate readily and this plant is considered a weed or invasive plant in some part of the USA.',
		imageUrl:'https://www.onlineplantguide.com/Image%20Library/P/5855.jpg'	
	},
	
];

// Plant Containers Types
const plantContainerImagePath = "images/plant-containers/";
const plantContainerTypeList= 
[
	{
		index: 0,
		imageUrl: plantContainerImagePath + "plastic.jpg"
	},
	{
		index: 1,
		imageUrl: plantContainerImagePath + "clay.jpg"
	},
	{
		index: 2,
		imageUrl: plantContainerImagePath + "ceramic.jpg"
	},
	{
		index: 3,
		imageUrl: plantContainerImagePath + "wood.jfif"
	},
	{
		index: 4,
		imageUrl: plantContainerImagePath + "concrete.jfif"
	}
];


// Team Members
const teamMemberImagePath = "images/team-members/";

const teamMemberList = [
    {  
		firstName: "Carol",
		lastName:"Jenkins" , 
		role: "CEO", joinYear: 1990 , 
		description: 'Nicknamed the grandmaster of plants at GreenRoots because of her vast knowledge and deidication of them. Her hobbies include walking in forests, hiking, and other outdoorsy activities. She is a lifelong vegeterian and teaches ecology courses at UMASS Boston once a week as a hobby.', 
		imageUrl: teamMemberImagePath + "random-person5.jpeg"
	},

	{  
		firstName: "Mark",
		lastName:"Smith", 
		role: "Director", 
		joinYear: 1996, 
		description: 'Described as dedicated and knowledgable. Mark has been with us since the early days of GreenRoots helping us build and organize our foundation from the ground up. His hobbies include cooking, sunbathing, sungazing, and everything to do with the solar system; Mark and plants share the same love for Sun!', 
		imageUrl: teamMemberImagePath + "random-person2.jpeg"
	},
	{  
		firstName: "Abigail",
		lastName:"Johnson", 
		role: "Coordinator", 
		joinYear: 2000, 
		description: "Workshops, community events, and plant resources are all managed by Abigail and we can't thank her enough for her dedication throughout the years. Abigail likes crossfit, jiu-jitsu, and gaming outside of work. Abigail prefers a carnivore diet and we respect her for that.", 
		imageUrl: teamMemberImagePath + "random-person3.jpeg"
	},
	{  
		firstName: "Joe ",
		lastName:"Applewood", 
		role: "Maintenance", 
		joinYear: 2012, 
		description: "Joe has been consistently reliable in maintaing the health of our facilities and it's participants for more than 2 decades. He loves automobiles, dogs, and NASCAR. He often talks about his two children who have a passion for botany." , 
		imageUrl: teamMemberImagePath + "random-person1.jpeg"
	},
];

const workshopList = [
    {  
		name: "Seed Starting for Beginners",
		typeIndex: 2,
		date: "03/06/2027",
		startTime: "10:00",
		endTime: "12:00",
		description: "Want to grow your own veggies or flowers? In this workshop we show you how to start seeds insidebefore it gets warm out. You get to take your seedlings home at the end.",
		maxSeatCount: 20,
		currentSeatCount: 12
	},
	{
		name: "Garden Cleanup Day",
		typeIndex: 1,
		date: "03/20/2027",
		startTime: "09:00",
		endTime: "13:00",
		description: "Come help us clean up the garden for spring. We'll be pulling weeds, fixing the beds and adding compost. We have gloves and tools so you just need to show up.",
		maxSeatCount: 30,
		currentSeatCount: 30
	},
	{
		name: "Composting at Home",
		typeIndex: 2,
		date: "04/03/2027",
		startTime: "13:00",
		endTime: "14:30",
		description: "Learn how to make compost out of your food scraps instead of throwing them away. We go over how to set up a bin and what you can and can't put in it.",
		maxSeatCount: 25,
		currentSeatCount: 8
	},
	{
		name: "Soil Testing Lab",
		typeIndex: 0,
		date: "04/17/2027",
		startTime: "11:00",
		endTime: "13:00",
		description: "Bring some dirt from your yard and we'll test it with you. You'll find out what your soil needs so your plants can grow better.",
		maxSeatCount: 15,
		currentSeatCount: 4
	},
	{
		name: "Talk with a City Farmer",
		typeIndex: 3,
		date: "05/01/2027",
		startTime: "18:00",
		endTime: "19:30",
		description: "A local farmer who grows food on a rooftop is coming t talk about farming in the city. You can ask questions at the end and there will be snacks.",
		maxSeatCount: 40,
		currentSeatCount: 22
	},
	{
		name: "Green Jobs Career Fair",
		typeIndex: 4,
		date: "05/15/2027",
		startTime: "10:00",
		endTime: "15:00",
		description: "Meet people who work in landscaping, parks and environmental jobs. Some places will be hiring for the summer so bring a resume if you have one.",
		maxSeatCount: 100,
		currentSeatCount: 47
	},
];



const communityInitiativeList = [
	{
		name: "Neighborhood Tree Planting",
		organizerList: ["Mark Smith", "Abigail Johnson"],
		date: "04/24/2027",
		description: "On Arbor Day we're planting 50 trees around the neighborhood. Trees give shade and help clean the air. You can sign up to help plant or to water them over the summer."
	},

	{
		name: "School Garden Program",
		organizerList: ["Abigail Johnson"],
		date: "03/01/2027",
		description: "We help local elementary schools build gardens so kids can learn where their food comes from. The students plant and take care of the garden all year."
	},
	{
		name: "Free Seed Library",
		organizerList: ["Carol Jenkins", "Joe Applewood"],
		date: "02/01/2027",
		description: "You can borrow seeds from us for free. After you grow your plants, save some of the seeds and bring them back so other people can use them too."
	},
];


const upcomingWorkshopIndexList=[1,0,2,3];
const featuredPlantIndexList= [0,4];
const activeWorkshopIndexList=[0,1,3,5];

//#endregion;


//#region --------------------FUNCTIONS -----------------------
function generateNavBar() // makes a nav bar
{
	const container = document.getElementById("navBarContainer");
	const navBar = document.createElement("nav");

	navBar.innerHTML = `
		<a href="index.html">Home</a>
		<a href="about.html">About Us</a>
		<a href="resources.html">Plant Resources</a>
		<a href="events.html">Workshops</a>
		<a href="registration.html">Registration</a>
		<a href="calculator.html">Garden Calculator</a>
	`;

	container.append(navBar);
};

function generateFooter()
{
    const container = document.getElementById("footerContainer");
    const footerText = document.createElement("p");
    footerText.innerHTML = `
      <p>&copy; 2026 GreenRoots Hub Inc. All rights reserved.</p>
      `;

   // console.log("FOOTER GENERATED");
    container.appendChild(footerText);
};

// Home
function buildHome(){
	// Featured Plants
	{
		const container = document.getElementsByClassName("plantSectionContainer")[0];

		if(featuredPlantIndexList.length > 0)
		{
			//container.innerHTML = "";
			
			for (const featuredPlantIndex of featuredPlantIndexList) 
			{
				if (featuredPlantIndex < 0 || featuredPlantIndex >= plantList.length) 
				{
					continue;
				}
				container.appendChild(getPlantSection( plantList[featuredPlantIndex]));
			}
		}
		else{
			container.appendChild(getParagraphElement("No featured plants"));
		}
	}

	//Upcoming Events
	{
		const container = document.getElementById("upcomingEventSectionContainer");		

		if(upcomingWorkshopIndexList.length > 0)
		{

			for (const upcomingWorkshopIndex of upcomingWorkshopIndexList) 
			{
		
				if (upcomingWorkshopIndex < 0 || upcomingWorkshopIndex >= workshopList.length) 
				{
					continue;
				}
				container.appendChild(getUpcomingWorkshopEventSection(workshopList[upcomingWorkshopIndex]));
			}
		}
		else{
			container.appendChild(getParagraphElement("No upcoming events"));
		}
	}	
	
	// Community Initiatives
	{
		const container = document.getElementById("communityInitiativeContainer");		

		if(communityInitiativeList.length > 0)
		{
			for (const communityInitiative of communityInitiativeList) 
			{
				container.appendChild(getCommunityInitiativeSection(communityInitiative));
			}
		}
		else{
			container.appendChild(getParagraphElement("No community initiatives"));
		}
	}
}
// Resources
function buildResources(){

	document.getElementById("plantSearchButton").addEventListener("click", tryGeneratePlantSectionsBasedOnPref);

	// Create ContainerType Radio
	{
		const container = document.getElementById("plantTypeContainerInputSectionContainer");
		for (const plantContainerType of plantContainerTypeList)
		{
			container.appendChild(getContainerTypeRadioInput(plantContainerType));
		}
	}
	
	// Set Default Values For Search Tool

	const sunlightLevel = 0;
	const selectedIndex = 0;


	document.getElementById("sunlightLevelInput").value = sunlightLevel;

	const radioButtons = document.querySelectorAll(
		'.plantTypeContainerRadioInput'
	);
	
	radioButtons.forEach(radio => {
		console.log(radio.value);
	});

	radioButtons[selectedIndex].checked = true;
}

function tryGeneratePlantSectionsBasedOnPref(){

	const container = document.getElementsByClassName("plantSectionContainer")[0];
	container.innerHTML=''; // Clear Current Results
	
	//let maxResultCount = 10;

	let difficultyLevel = document.getElementById("difficultyLevelInput").selectedIndex;
	
	// Find Container Index
	let containerIndex = -1;
	let sunlightLevel = document.getElementById("sunlightLevelInput").value;

	const radioButtons = document.querySelectorAll(
		'.plantTypeContainerRadioInput'
	);
	
	containerIndex = Array.from(radioButtons).findIndex(
		radio => radio.checked
	);

	console.log("DIFFICULTY:" + difficultyLevel+"\n"+ "CONTAINER INDEX: "+ containerIndex);


	console.log("Plant Search execute at :" +  Date.now());
	let resultCount = 0;


	for (const plant of plantList)
	{

		if(plant.sunlightLevel < sunlightLevel || plant.difficultyLevel < difficultyLevel|| !plant.containerIndexList.includes(containerIndex))
		{
			continue;
		}
		container.appendChild(getPlantSection(plant));
		resultCount++;
	}


	let resultsCountText = document.getElementById("resultsCountText");

	if(resultCount > 0){
		resultsCountText.textContent = 'Results Found:'+ resultCount;
	}
	else{
		resultsCountText.textContent = 'No Results Found'
	}

};

// About Us
function buildAbout(){
	
	// Create Team Members Sections
	const container = document.getElementById("teamMemberSectionContainer");
	for (const teamMember of teamMemberList)
	{
		const section = getTeamMemberSection(teamMember);
		container.appendChild(section);
	}
}

// Events
function buildEvents(){
	const container = document.getElementById("eventSectionContainer");
	container.innerHTML = '';

	//i= 0;

	for (const activeWorkshopIndex of activeWorkshopIndexList)
	{
		const section = getWorkshopEventSection(workshopList[activeWorkshopIndex]);

		if(workshopList[activeWorkshopIndex].currentSeatCount < workshopList[activeWorkshopIndex].maxSeatCount)
		{
			section.querySelector("#registerButton").addEventListener("click", () => tryRegisterWorkshopEvent(activeWorkshopIndex));
		}
		else
		{
			section.querySelector("#registerButton").disabled = true;
		}
		
		container.appendChild(section);
		// console.log(i);
		// i++;
	}
}


// Calculator
function buildCalculator(){

	
	document.getElementById("calculateButton").addEventListener("click", tryUseSoilVolumeCalculator);


	document.getElementById("lengthInput").value = 0;
	document.getElementById("widthInput").value = 0;
	document.getElementById("heightInput").value = 0;
};

function tryUseSoilVolumeCalculator()
{
	let length = document.getElementById("lengthInput").value
	let width = document.getElementById("widthInput").value;
	let height = document.getElementById("heightInput").value;

	let soilVolume = length * width * height;

	document.getElementById("calculateResultText").innerHTML=`
	    Your soil volume is: <strong>${soilVolume}</strong>
	`;
}

function getParagraphElement(textString){
	const paragraph = document.createElement("p");
	paragraph.innerText = textString;
	return paragraph
}


function tryRegisterWorkshopEvent(activeWorkshopIndex){
	const workshopEventObject = workshopList[activeWorkshopIndex];
	console.log("REGISTER FOR "+ workshopEventObject.name);

	if(workshopEventObject.currentSeatCount >= workshopEventObject.maxSeatCount){
		console.log("WORKSHOP NO SEATS AVAILABLE");
		return;
	}

	workshopEventObject.currentSeatCount++;
	
	buildEvents();
}

// Create Sections
function getPlantSection(plantObject)
{
	const section = document.createElement("article");

	section.innerHTML=`
		<article class="plantSection">
			<img src="${plantObject.imageUrl}" alt="Description of the image">
			<span class="plantInfo">
				<h3>${plantObject.name}</h3>
				<p>Difficulty: ${plantObject.difficultyLevel} </p>
				<p>Container: ${getCombinedStringViaIndexList(plantObject.containerIndexList,containerTypeStringList,"/")}</p>
				<p>Sunlight Level: ${plantObject.sunlightLevel}</p>
				<p>${plantObject.description}</p>
			</span>
		</article>
	`;

	return section;
};

function getContainerTypeRadioInput(containerTypeObject)
{
	const section = document.createElement("article");
	section.className ="plantTypeContainerInputSection";
	const index = containerTypeObject.index;
	const containerName =containerTypeStringList[index];
	const containerDescription = "Image of " + containerName;

	const id= 'plantTypeContainerRadioInput'+index;
		//<article class="plantTypeContainerInputSection">

	section.innerHTML=`
			<label for=${id}>${containerName}</label>
			<img class="plantContainerIcon" src=${containerTypeObject.imageUrl} alt=${containerDescription}>
			<input type="radio" class=plantTypeContainerRadioInput id=${id} name=plantTypeContainerRadioInput value=${index} />
	`;

	return section;
};


function getTeamMemberSection(teamMemberObject)
{
	const section = document.createElement("article");
	section.innerHTML=`
        <article class="teamMemberSection">
            <img class="profileImage" src="${teamMemberObject.imageUrl}" alt="Description of the image">
            <span class="profileInfo">
                <h3>${teamMemberObject.firstName} ${teamMemberObject.lastName}</h3>
                <h4>${teamMemberObject.role} Since ${teamMemberObject.joinYear}</h4>
				<p>${teamMemberObject.description}</p>
            </span>
        </article>
	`;
	return section;
}

function getUpcomingWorkshopEventSection(workshopEventObject){
	const section = document.createElement("article");
	section.innerHTML=`
	 <article class ="upcomingEventSection">
		<h3>${workshopEventObject.name}</h3>
		<p>${workshopTypeStringList[workshopEventObject.typeIndex]}</p>
	 	<p>${workshopEventObject.date}</p>
		<p>${getTimeRangeString(workshopEventObject)}</p>
		<p>${workshopEventObject.description}</p>
        </article>
	`;
	return section;
}

function getCommunityInitiativeSection(communityInitiativeObject){
	const section = document.createElement("article");
	section.innerHTML=`
		<article class="communityInitiativeSection">
			<h3>${communityInitiativeObject.name}</h3>
			<h4>Organizer(s):${getCombinedString(communityInitiativeObject.organizerList)}</h4>
			<p>${communityInitiativeObject.description}</p>
			</article>
	`;
	return section;
}

function getWorkshopEventSection(workshopEventObject){


	let isSeatsAvailable= workshopEventObject.currentSeatCount < workshopEventObject.maxSeatCount;
	let seatCountHtml= workshopEventObject.currentSeatCount+'/'+ workshopEventObject.maxSeatCount;

	let registerButtonHtml;
	if(isSeatsAvailable)
	{
		seatCountHtml+=' Seats Available';
		registerButtonHtml ='<button id="registerButton">Register</button>';
	}
	else
	{
		seatCountHtml+=' Seats Full';
		//seatCountString = '${workshopEventObject.currentSeatCount}/${workshopEventObject.maxSeatCount}';
		registerButtonHtml ='<button id="registerButton">Unavailable</button>';
	}
	
	const section = document.createElement("article");
	section.innerHTML=`
	<article class ="eventSection">
		<h3>${workshopEventObject.name}</h3>
		<p>${workshopEventObject.date} | ${getTimeRangeString(workshopEventObject)}</p>
		<p>${seatCountHtml}</p>
		<p>${workshopEventObject.description}</p>
		<p>${registerButtonHtml}</p>
	</article>
	`;
	return section;
}

function formatTime(time24)
{
	const [hourString, minuteString] = time24.split(":");
	let hour = parseInt(hourString, 10);
	const suffix = hour >= 12 ? "PM" : "AM";
	hour = hour % 12 || 12;
	return hour + ":" + minuteString + suffix;
}

function getTimeRangeString(workshopEventObject)
{
	return formatTime(workshopEventObject.startTime) + "-" + formatTime(workshopEventObject.endTime);
}

function getDurationString(startTime,duration){
	const minutesPerHour = 60;
	return startTime + duration; 
}

function getCombinedStringViaIndexList(stringIndexList,stringList,seperatorString)
{
	const combinedString = stringIndexList
    .map(index => stringList[index])
    .join(seperatorString);
	return combinedString;
}

function getCombinedString(stringList, separatorString) 
{
    return stringList.join(separatorString);
}

//#endregion



// Post
//#region ---------POST-------------

generateNavBar();
generateFooter();

const currentPage = window.location.pathname.split("/").pop().replace(".html", "") || "index";
console.log("PAGE:" + currentPage);

switch (currentPage)
{
    case "index":
        buildHome();
        break;

    case "about":
        buildAbout();
        break;

    case "resources":
        buildResources();
        break;

    case "events":
        buildEvents();
        break;

    case "calculator":
        buildCalculator();
        break;
}

//#endregion