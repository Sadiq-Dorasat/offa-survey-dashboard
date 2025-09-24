const fs = require('fs');

// Raw survey data (first 100 responses)
const rawData = `Female	29 - 44	London	I live with family	Very important	No																									No												Yes			Trusted recommendation	Greater confidence in Sharia compliance								I'm unsure what they offer	I'm unsure how they are different to conventional		Yes	Yes	To provide a stable home for my family	Yes	Yes	
Male	29 - 44	Yorkshire & Humber	I own a home with a mortgage / HPP	Very important	No																									Yes, currently using	Yes	Too expensive				Not enough options				I feel unhappy or uneasy about it because of my faith		Yes	More competitive prices					Easier access and application			Too expensive		Not enough providers				Yes	Yes	To build generational wealth	Not sure	Yes	
Female	29 - 44	West Midlands	I rent	Very important	No																									No												Yes			Trusted recommendation			Easier access and application					Not enough providers	I'm unsure what they offer			Yes	Yes	To provide a stable home for my family	Yes	Yes	
Female	18 - 28	Yorkshire & Humber	I live with family	Very important	No																									No												Yes			Trusted recommendation	Greater confidence in Sharia compliance							Not enough providers	I'm unsure what they offer			Not sure	Yes	To provide a stable home for my family	Yes	Yes	
Female	45 - 59	London	I own a home with a mortgage / HPP	Very important	No																									Yes, currently using	No		Didn't trust the providers			Not enough options				I feel unhappy or uneasy about it because of my faith		Not sure			Trusted recommendation	Greater confidence in Sharia compliance							Not enough providers	I'm unsure what they offer			Yes	Yes	To provide a stable home for my family	Not sure	Yes	
Male	60 or above	West Midlands	I own a home with a mortgage / HPP	Very important	No																									Yes, used in past	Yes					Not enough options				I feel unhappy or uneasy about it because of my faith		No	More competitive prices					Easier access and application			Too expensive		Not enough providers				Yes	Yes	To provide a stable home for my family	No		
Female	18 - 28	London	I live with family	Very important	No																									No												Yes			Trusted recommendation		Improved reputation						Not enough providers	I'm unsure what they offer			Yes	Yes	To provide a stable home for my family	No		
Female	29 - 44	North West	I rent	Very important	No																									No												Not sure				Greater confidence in Sharia compliance	Improved reputation							I'm unsure what they offer	I'm unsure how they are different to conventional		Yes	Yes	To provide a stable home for my family	Not sure	Not sure	
Male	18 - 28	North West	I live with family	Very important	No																									No												Yes			Trusted recommendation	Greater confidence in Sharia compliance							Not enough providers	I'm unsure what they offer			Yes	Yes	To build generational wealth	Yes	Yes	
Male	29 - 44	North West	I rent	Very important	No																									No												Not sure				Greater confidence in Sharia compliance								I'm unsure what they offer	I'm unsure how they are different to conventional		Yes	Yes	For investment / rental income	Not sure	Not sure	
Female	45 - 59	West Midlands	I own a home with a mortgage / HPP	Very important	Yes, used in the past	Religious beliefs / ethical values	Avoiding interest (riba)					Neutral	8 – 14 days	Unhappy		Long decision times		High costs		Hard to find providers			Faster application decisions		Lower costs					Yes, currently using	Yes					Not enough options			didn't support	I feel unhappy or uneasy about it because of my faith		Yes	More competitive prices					Easier access and application			Too expensive		Not enough providers				Yes	Yes	To provide a stable home for my family	No		
Female	18 - 28	London	I live with family	Somewhat important	No																									No												Yes			Trusted recommendation	Greater confidence in Sharia compliance								I'm unsure what they offer	I'm unsure how they are different to conventional		Yes	Yes	To provide a stable home for my family	No		
Male	60 or above	West Midlands	I own a home with a mortgage / HPP	Very important	Yes, used in the past	Religious beliefs / ethical values	Avoiding interest (riba)					Somewhat positive	8 – 14 days	Unhappy		Long decision times		High costs							Lower costs			More providers to choose from		Yes, currently using	Yes								Had to remortgage	I feel unhappy or uneasy about it because of my faith		Yes	More competitive prices					Easier access and application					Not enough providers				Yes	Yes	To provide a stable home for my family	No		
Female	29 - 44	West Midlands	I rent	Very important	No																									No												Yes			Trusted recommendation			Easier access and application		Ethical and values-aligned							Not sure	Yes	To provide a stable home for my family	Not sure	Yes	
Female	18 - 28	London	I live with family	Very important	No																									No												Yes			Trusted recommendation									I'm unsure what they offer			Yes	Yes	To provide a stable home for my family	No		
Male	29 - 44	London	I own a home with a mortgage / HPP	Somewhat important	No																									Yes, currently using	Yes	Too expensive				Not enough options				I feel unhappy or uneasy about it because of my faith		Yes	More competitive prices					Easier access and application			Too expensive				I'm unsure how they are different to conventional		Yes	Yes	To provide a stable home for my family	Not sure	Not sure	
Male	45 - 59	London	I own a home with a mortgage / HPP	Somewhat important	No																									Yes, currently using	Yes	Too expensive		Not sure it's genuinely Sharia-compliant						I feel unhappy or uneasy about it because of my faith		Yes	More competitive prices			Greater confidence in Sharia compliance					Too expensive				I'm unsure how they are different to conventional		Yes	Yes	To build generational wealth	Yes	Yes	kutubd@hotmail.com
Male	29 - 44	Prefer not to say	I own a home with a mortgage / HPP	Very important	No																									Yes, currently using	Yes	Too expensive								I feel unhappy or uneasy about it because of my faith		Yes	More competitive prices								Too expensive	Old-fashioned and slow					Yes	Yes	To provide a stable home for my family	Yes	Not sure	
Female	45 - 59	East Midlands	I rent	Very important	No																									No												Not sure	More competitive prices					Easier access and application						I'm unsure what they offer			Yes	Yes	To provide a stable home for my family	Not sure	Not sure	rk71@hotmail.co.uk
Male	29 - 44	London	I own a home outright	Very important	Yes, currently using	Religious beliefs / ethical values						Neutral	8 – 14 days	Unhappy	Too much paperwork/documents required								Faster application decisions							No												Yes	More competitive prices			Greater confidence in Sharia compliance				Ethical and values-aligned							Yes	Yes	To provide a stable home for my family	Not sure	Yes	
Male	29 - 44	London	I live with family	Somewhat important	No																									Yes, currently using	Yes	Too expensive				Not enough options				I feel unhappy or uneasy about it because of my faith		Yes	More competitive prices					Easier access and application			Too expensive		Not enough providers				Not sure	Not sure	To provide a stable home for my family	Yes	Yes	
Prefer not to say	29 - 44	London	I rent	Very important	No																									No												Yes	More competitive prices			Greater confidence in Sharia compliance					Too expensive		Not enough providers				Not sure	Yes	To provide a stable home for my family	Yes	Yes	
Female	29 - 44	West Midlands	I live with family	Very important	No																									No												Yes	More competitive prices			Greater confidence in Sharia compliance					Too expensive		Not enough providers				Not sure	Yes	To provide a stable home for my family	Yes	Yes	
Male	18 - 28	West Midlands	I live with family	Very important	No																									No												Yes	More competitive prices			Greater confidence in Sharia compliance							Not enough providers				Yes	Yes	To provide a stable home for my family	Not sure	Yes	mahussain_1999@hotmail.com
Female	29 - 44	London	I live with family	Very important	No																									No												Yes				Greater confidence in Sharia compliance		Easier access and application			Too expensive		Not enough providers				Not sure	Yes	To provide a stable home for my family	Yes	Yes	
Male	29 - 44	London	I rent	Very important	No																									No												No				Greater confidence in Sharia compliance			Halal							Don't believe it's halal	Yes	Yes	To build generational wealth	Yes	No	
Male	29 - 44	London	I live with family	Very important	No																									No												Yes	More competitive prices				Improved reputation				Too expensive		Not enough providers				Yes	Yes	To build generational wealth	Yes	Yes	
Male	29 - 44	London	I live with family	Very important	No																									No												Yes				Greater confidence in Sharia compliance		Easier access and application					Not enough providers		I'm unsure how they are different to conventional		Yes	Yes	To build generational wealth	Not sure	Yes	
Male	29 - 44	London	I rent	Very important	No																									No												Not sure	More competitive prices			Greater confidence in Sharia compliance							Not enough providers	I'm unsure what they offer			Yes	Yes	To build generational wealth	Yes	Yes	muj_hairan@hotmail.co.uk
Female	45 - 59	London	I own a home with a mortgage / HPP	Somewhat important	No																									Yes, currently using	No	Too expensive				Not enough options				I feel unhappy or uneasy about it because of my faith		Yes	More competitive prices					Easier access and application					Not enough providers	I'm unsure what they offer			Yes	Yes	To provide a stable home for my family	No		
Male	29 - 44	London	I rent	Very important	No																									No												Yes	More competitive prices					Easier access and application			Too expensive		Not enough providers				Yes	Yes	To provide a stable home for my family	Yes	Yes	etflats@gmail.com
Male	29 - 44	London	I live with family	Very important	No																									No												Not sure	More competitive prices			Greater confidence in Sharia compliance					Too expensive					Not sure if they are actually shari'ah compliant	Yes	Yes	To provide a stable home for my family	Yes	Not sure	zulfi99@hotmail.co.uk
Male	29 - 44	London	I rent	Very important	No																									No												Yes	More competitive prices								Too expensive	Old-fashioned and slow					Not sure	Yes	To provide a stable home for my family	Yes	Yes	
Male	18 - 28	London	I live with family	Very important	No																									No												Yes	More competitive prices			Greater confidence in Sharia compliance					Too expensive		Not enough providers				Yes	Yes	To provide a stable home for my family	Yes	Yes	ypatel63c@gmail.com
Female	29 - 44	West Midlands	I live with family	Very important	No																									No												Yes	More competitive prices		Trusted recommendation									I'm unsure what they offer	I'm unsure how they are different to conventional		Not sure	Yes	To provide a stable home for my family	Yes	Yes	
Male	29 - 44	Wales	I own a home with a mortgage / HPP	Very important	No																									Yes, currently using	Yes	Too expensive								I feel unhappy or uneasy about it because of my faith		Yes	More competitive prices			Greater confidence in Sharia compliance					Too expensive		Not enough providers				Yes	Yes	To provide a stable home for my family	No		rma300189@gmail.com
Female	18 - 28	West Midlands	I live with family	Very important	No																									No												Yes	More competitive prices					Easier access and application			Too expensive		Not enough providers				Yes	Yes	To build generational wealth	Not sure	Not sure	
Female	45 - 59	South East	I own a home with a mortgage / HPP	Somewhat important	No																									Yes, currently using	Yes	Too expensive							We had complex needs as my husband is a contractor and therefore not easy to prove imcome	I feel unhappy or uneasy about it because of my faith		Yes	More competitive prices					Easier access and application			Too expensive						Yes	Yes	To provide a stable home for my family	No		
Male	29 - 44	Prefer not to say	I own a home outright	Very important	No																									No												No							Easy: change the product to have no relationship or bearing to interest. Interest masquerading as 'rent' and banks having no responsibility for costs despite 75% ownership, etc. are all unislamic. A simple solution is for the 'bank' to buy the house and sell it at a higher price. Shouldn't matter how long it takes to pay.							They are unislamic!	No	Yes	To provide a stable home for my family	No		
Female	29 - 44	North East	I rent	Very important	No																									No												Yes						Easier access and application								I am not well informed between them	Yes	No	To provide a stable home for my family	Yes	Yes	vaheed24@yahoo.com
Female	29 - 44	London	I own a home with a mortgage / HPP	Somewhat important	No																									Yes, currently using	Yes		Didn't trust the providers							It is not an issue for me		Yes	More competitive prices				Improved reputation					Old-fashioned and slow			I'm unsure how they are different to conventional		Yes	No	To provide a stable home for my family	No		
Male	29 - 44	London	I rent	Somewhat important	No																									No												Not sure	More competitive prices			Greater confidence in Sharia compliance					Too expensive				I'm unsure how they are different to conventional		Yes	Yes	To provide a stable home for my family	Yes	No	
Female	45 - 59	Prefer not to say	I own a home outright	Very important	Yes, used in the past	Religious beliefs / ethical values	Avoiding interest (riba)					Somewhat negative	15 – 31 days	Neither	Too much paperwork/documents required		Lack of transparency	High costs		Hard to find providers								More providers to choose from	Clearer explanation of Sharia compliance	Yes, used in past	Yes			Not sure it's genuinely Sharia-compliant					They was probably only HSBC amanah at the time and no other option	I feel unhappy or uneasy about it because of my faith		Yes				Greater confidence in Sharia compliance			A focus on shariah, rather than try to "halalify" conventional mortgages. I am willing to pay more for a strictly halal product. I believe there are only pfida,						I'm unsure how they are different to conventional	They appear to be conventional banks except Pfida	Yes	Yes	To provide a stable home for my family	Yes	Not sure	
Female	29 - 44	South East	I rent	Very important	No																									No												Yes	More competitive prices					Easier access and application			Too expensive		Not enough providers				Yes	Yes	To provide a stable home for my family	Not sure	Yes	
Female	29 - 44	North West	I own a home with a mortgage / HPP	Very important	No																									Yes, currently using	Yes			Not sure it's genuinely Sharia-compliant						I feel unhappy or uneasy about it because of my faith		Yes	More competitive prices			Greater confidence in Sharia compliance						Old-fashioned and slow	Not enough providers				Yes	Yes	To provide a stable home for my family	Yes	Not sure	
Male	45 - 59	East Midlands	I own a home with a mortgage / HPP	Very important	No																									Yes, currently using	Yes				Too complex or slow					I feel unhappy or uneasy about it because of my faith		Yes						Easier access and application	Quick	Ethical and values-aligned		Old-fashioned and slow					Yes	No	To provide a stable home for my family	No		markrla6@googlemail.com
Male	29 - 44	North West	I live with family	Very important	No																									No												Yes	More competitive prices					Easier access and application			Too expensive		Not enough providers				Yes	Yes	To provide a stable home for my family	Yes	Yes	nizkhan18@hotmail.com
Male	29 - 44	South East	I own a home with a mortgage / HPP	Very important	Yes, currently using	Religious beliefs / ethical values	Avoiding interest (riba)					Somewhat positive	8 – 14 days	Neither	Too much paperwork/documents required					Hard to find providers					Lower costs				Clearer explanation of Sharia compliance	No												Yes	More competitive prices					Easier access and application		Ethical and values-aligned			Not enough providers				Yes	Yes	To provide a stable home for my family	Yes	Yes	
Male	45 - 59	North West	I own a home outright	Very important	No																									Yes, used in past	No			Not sure it's genuinely Sharia-compliant				Already had a mortgage before learning about it		I feel unhappy or uneasy about it because of my faith		No				Greater confidence in Sharia compliance	Improved reputation								I'm unsure how they are different to conventional		Yes	Yes	To provide a stable home for my family	Yes	Not sure	
Male	29 - 44	London	I rent	Very important	No																									No												Yes	More competitive prices					Easier access and application			Too expensive		Not enough providers				Yes	Yes	To provide a stable home for my family	Yes	Not sure	saihousanyang@hotmail.com
Male	45 - 59	South East	I own a home with a mortgage / HPP	Somewhat important	No																									Yes, currently using	Yes		Didn't trust the providers		Too complex or slow					I feel unhappy or uneasy about it because of my faith		Yes	More competitive prices				Improved reputation				Too expensive	Old-fashioned and slow					Yes	Yes	To provide a stable home for my family	Yes	Yes	
Male	29 - 44	North West	I live with family	Very important	No																									No												Yes			Trusted recommendation	Greater confidence in Sharia compliance				Ethical and values-aligned			Not enough providers				No	No	To provide a stable home for my family	Yes	Yes	
Female	18 - 28	London	I live with family	Very important	No																									No												Yes				Greater confidence in Sharia compliance		Easier access and application							I'm unsure how they are different to conventional	Not halal	Yes	Yes	To provide a stable home for my family	Yes	Yes	
Female	29 - 44	North West	I own a home outright	Very important	No																									Yes, used in past	Yes	Too expensive							Overral worked out better financially to choose conventional mortgage		Because I understand my faith deeply, after much research and discussion, as a family we realised there's not much difference in conventional Vs halal mortgage, the only difference is terminology and and what point the extra is charged, and the sin is not on the person taking the load if in desperate circumstances for their own home, we only took conventional mortgage once we were satisfied that Islamically it would be OK, although yes in an ideal world we would feel better if halal mortgage option were financially more feasible then we would have chosen Sharia compliant option	Not sure	More competitive prices			Greater confidence in Sharia compliance					Too expensive		Not enough providers				Yes	No	I do not want to own a home	Yes	Yes	haneefahsheikh2016@gmail.com
Female	29 - 44	London	I live with family	Very important	No																									No												Yes				Greater confidence in Sharia compliance				Ethical and values-aligned					I'm unsure how they are different to conventional		Yes	Yes	To build generational wealth	Yes	Yes	sabysabriye@gmail.com
Male	45 - 59	London	I own a home outright	Very important	No																									Yes, used in past	No								Islamic Finance options did not exist in 2000	I feel unhappy or uneasy about it because of my faith		Yes	More competitive prices					Easier access and application			Too expensive		Not enough providers				No	No	To provide a stable home for my family	Yes	Yes	
Male	45 - 59	North West	I rent	Very important	No																									Yes, used in past	No			Not sure it's genuinely Sharia-compliant						I feel unhappy or uneasy about it because of my faith		Yes			Trusted recommendation			Easier access and application		Ethical and values-aligned			Not enough providers				Yes	No	I do not want to own a home	Not sure	Yes	soyf786@hotmail.com
Male	29 - 44	London	I live with family	Very important	No																									No												Yes	More competitive prices			Greater confidence in Sharia compliance					Too expensive					Most are not actually sharia compliant and violate a lot of the principles of transactional law. In reality they are gimmicks and replicate conventional products along with the same effects	No	Yes	To provide a stable home for my family	Yes	No	
Female	45 - 59	West Midlands	I rent	Very important	No																									No												Yes	More competitive prices			Greater confidence in Sharia compliance					Too expensive						Yes	Yes	For investment / rental income	Yes	Yes	hanoverian71@gmail.com
Male	29 - 44	East Midlands	I own a home with a mortgage / HPP	Very important	No																									Yes, currently using	No	Too expensive					Not aware of it			I feel unhappy or uneasy about it because of my faith		Yes	More competitive prices					Easier access and application			Too expensive		Not enough providers				Yes	Yes	To provide a stable home for my family	Yes	Yes	
Female	29 - 44	London	I rent	Very important	No																									No												No				Greater confidence in Sharia compliance			Currently there isn't a sharia compliant mortgage. The current financial services available isn't  accessible for those who truly need it.						I'm unsure how they are different to conventional		Yes	No	To provide a stable home for my family	Yes	No	
Female	45 - 59	East Midlands	I own a home outright	Very important	No																									No												Not sure	More competitive prices			Greater confidence in Sharia compliance					Too expensive			I'm unsure what they offer			No	Yes	To provide a stable home for my family	Yes	Not sure	
Male	29 - 44	East Midlands	I own a home with a mortgage / HPP	Very important	Yes, currently using	Religious beliefs / ethical values	Avoiding interest (riba)					Somewhat positive	1 – 7 days	Neither	Too much paperwork/documents required			High costs		Hard to find providers					Lower costs			More providers to choose from		No												Yes	More competitive prices					Easier access and application		Ethical and values-aligned			Not enough providers				Yes	Yes	To provide a stable home for my family	Not sure	Yes	
Female	60 or above	London	I own a home outright	Very important	No																									Yes, used in past	No								I had this before I became Muslim and it was nearly finishing	I feel unhappy or uneasy about it because of my faith		Yes				Greater confidence in Sharia compliance		Easier access and application			Too expensive				I'm unsure how they are different to conventional		Yes	Yes	To provide a stable home for my family	Not sure	Not sure	
Female	29 - 44	North West	I rent	Very important	No																									No												Yes		Better digital experience	Trusted recommendation									I'm unsure what they offer	I'm unsure how they are different to conventional		Yes	Yes	To provide a stable home for my family	Not sure	Yes	
Female	45 - 59	South West	I rent	Very important	No																									No												Yes	More competitive prices			Greater confidence in Sharia compliance					Too expensive						Yes	Yes	To build generational wealth	Not sure	Not sure	
Male	29 - 44	London	I own a home with a mortgage / HPP	Very important	No																									Yes, currently using	No	Too expensive				Not enough options				I feel unhappy or uneasy about it because of my faith		Yes	More competitive prices					Easier access and application					Not enough providers		I'm unsure how they are different to conventional		Yes	Yes	To provide a stable home for my family	Yes	Yes	habibul.islam@hotmail.co.uk
Female	29 - 44	Yorkshire & Humber	I live with family	Very important	No																									No												Yes	More competitive prices				Improved reputation						Not enough providers	I'm unsure what they offer			Yes	Yes	I do not want to own a home	Not sure	Not sure	
Female	45 - 59	East Midlands	I own a home outright	Very important	No																									Yes, used in past	No	Too expensive				Not enough options				I feel unhappy or uneasy about it because of my faith		Not sure					Improved reputation	Easier access and application			Too expensive		Not enough providers				Not sure	Not sure	To provide a stable home for my family	Not sure	Not sure	
Female	18 - 28	North West	I live with family	Very important	No																									No												Yes				Greater confidence in Sharia compliance		Easier access and application						I'm unsure what they offer	I'm unsure how they are different to conventional		Not sure	Yes	To provide a stable home for my family	Yes	Not sure	
Male	29 - 44	London	I rent	Very important	No																									No												Yes	More competitive prices				Improved reputation				Too expensive		Not enough providers				No	Yes	To provide a stable home for my family	Yes	Yes	jawad.kho@gmail.com
Male	18 - 28	London	Prefer not to say	Somewhat important	No																									No												No				Greater confidence in Sharia compliance							Not enough providers		I'm unsure how they are different to conventional		No	Not sure	To build generational wealth	Not sure	Not sure	
Female	45 - 59	London	I own a home with a mortgage / HPP	Somewhat important	No																									Yes, currently using	Yes	Too expensive		Not sure it's genuinely Sharia-compliant						I feel unhappy or uneasy about it because of my faith		Not sure	More competitive prices			Greater confidence in Sharia compliance					Too expensive				I'm unsure how they are different to conventional		Yes	Not sure	To provide a stable home for my family	No		sarahjaig@hotmail.com
Female	29 - 44	Yorkshire & Humber	I own a home with a mortgage / HPP	Very important	No																									Yes, currently using	Yes	Too expensive			Too complex or slow					I feel unhappy or uneasy about it because of my faith		Yes	More competitive prices			Greater confidence in Sharia compliance					Too expensive		Not enough providers				Yes	Yes	To provide a stable home for my family	No		
Female	18 - 28	London	I live with family	Very important	No																									Yes, currently using	Yes						Not aware of it			I feel unhappy or uneasy about it because of my faith		Yes				Greater confidence in Sharia compliance		Easier access and application		Ethical and values-aligned			Not enough providers				Yes	Yes	To build generational wealth	Not sure	Yes	afreenali1169@gmail.com
Female	60 or above	Wales	I own a home with a mortgage / HPP	Very important	No																									Yes, currently using	No				Too complex or slow			Already had a mortgage before learning about it		I feel unhappy or uneasy about it because of my faith		Yes			Trusted recommendation	Greater confidence in Sharia compliance								I'm unsure what they offer			Yes	Yes	To provide a stable home for my family	No		daadisam@gmail.com
Female	29 - 44	London	I live with family	Very important	No																									No												Yes			Trusted recommendation		Improved reputation						Not enough providers		I'm unsure how they are different to conventional		Not sure	Yes	To provide a stable home for my family	Not sure	Yes	
Female	45 - 59	South East	I own a home outright	Very important	No																									No												Yes	More competitive prices			Greater confidence in Sharia compliance					Too expensive			I'm unsure what they offer			Not sure	Yes	To provide a stable home for my family	Yes	Not sure	
Male	18 - 28	North West	I rent	Very important	No																									No												Yes	More competitive prices					Easier access and application			Too expensive		Not enough providers				Yes	Yes	To provide a stable home for my family	Yes	Yes	
Female	18 - 28	London	I live with family	Very important	No																									No												Yes				Greater confidence in Sharia compliance		Easier access and application					Not enough providers		I'm unsure how they are different to conventional		Yes	Yes	To build generational wealth	Yes	Yes	
Female	18 - 28	London	I live with family	Very important	No																									No												Yes	More competitive prices					Easier access and application			Too expensive		Not enough providers				Yes	Yes	To provide a stable home for my family	Yes	Not sure	shayla2385@icloud.com
Female	18 - 28	London	I rent	Very important	No																									No												Not sure	More competitive prices			Greater confidence in Sharia compliance					Too expensive		Not enough providers				Yes	Yes	To build generational wealth	No		
Female	45 - 59	South East	I rent	Very important	No																									No												Yes				Greater confidence in Sharia compliance					Too expensive						Yes	No	To provide a stable home for my family	Yes	Yes	
Male	45 - 59	West Midlands	I own a home outright	Very important	Yes, used in the past	Religious beliefs / ethical values	Avoiding interest (riba)					Somewhat negative	15 – 31 days	Neither				High costs	Poor customer service	Hard to find providers					Lower costs		Improved customer service			Yes, used in past	Yes			Not sure it's genuinely Sharia-compliant		Not enough options				I feel unhappy or uneasy about it because of my faith		Yes				Greater confidence in Sharia compliance	Improved reputation				Too expensive				I'm unsure how they are different to conventional		Yes	Yes	To build generational wealth	Yes	Not sure	
Female	45 - 59	Yorkshire & Humber	I own a home with a mortgage / HPP	Very important	No																									Yes, currently using	No				Too complex or slow	Not enough options				I feel unhappy or uneasy about it because of my faith		Yes	More competitive prices					Easier access and application						I'm unsure what they offer	I'm unsure how they are different to conventional		Yes	No	For investment / rental income	Yes	Yes	
Male	18 - 28	London	I live with family	Very important	No																									No												Yes	More competitive prices	Better digital experience						Ethical and values-aligned	Too expensive						Not sure	No	To build generational wealth	Yes	Yes	huzaifa.asghar97@gmail.com
Female	18 - 28	London	I own a home with a mortgage / HPP	Very important	No																									Yes, currently using	No	Too expensive			Too complex or slow					It is not an issue for me		Yes	More competitive prices								Too expensive		Not enough providers				Not sure	Yes	To provide a stable home for my family	Not sure	Yes	
Male	29 - 44	London	I rent	Not very important	No																									No												No	More competitive prices					Easier access and application						I'm unsure what they offer	I'm unsure how they are different to conventional		No	No	To build generational wealth	Yes	No	
Male	45 - 59	London	I rent	Very important	No																									No												Yes	More competitive prices					Easier access and application			Too expensive		Not enough providers				Yes	No	To provide a stable home for my family	Yes	Not sure	
Male	45 - 59	London	I own a home outright	Very important	No																									Yes, used in past	Yes	Too expensive		Not sure it's genuinely Sharia-compliant						I feel unhappy or uneasy about it because of my faith		Yes	More competitive prices			Greater confidence in Sharia compliance					Too expensive	Old-fashioned and slow					Yes	Yes	To provide a stable home for my family	Yes	Yes	
Male	18 - 28	London	I live with family	Very important	No																									No												Yes			Trusted recommendation		Improved reputation							I'm unsure what they offer	I'm unsure how they are different to conventional		Not sure	Not sure	I do not want to own a home	No		
Male	18 - 28	London	I rent	Very important	No																									No												Yes				Greater confidence in Sharia compliance		Easier access and application				Old-fashioned and slow	Not enough providers				Yes	Yes	To provide a stable home for my family	Yes	Not sure	as.abbas@hotmail.com
Male	29 - 44	North West	I own a home outright	Very important	No																									No												Yes	More competitive prices		Trusted recommendation					Ethical and values-aligned	Too expensive						Yes	Yes	To build generational wealth	Yes	Yes	
Male	29 - 44	North West	I rent	Very important	No																									No												Yes				Greater confidence in Sharia compliance		Easier access and application				Old-fashioned and slow	Not enough providers				Yes	Yes	To provide a stable home for my family	Yes	Yes	a_ahmed9@hotmail.com
Male	29 - 44	London	I rent	Very important	No																									No												Yes			Trusted recommendation	Greater confidence in Sharia compliance							Not enough providers	I'm unsure what they offer			Not sure	Yes	For investment / rental income	Not sure	Yes	
Male	29 - 44	London	I live with family	Very important	No																									No												Not sure	More competitive prices					Easier access and application			Too expensive		Not enough providers				Yes	Yes	To provide a stable home for my family	Yes	No	
Male	29 - 44	London	I own a home with a mortgage / HPP	Very important	No																									Yes, currently using	Yes	Too expensive		Not sure it's genuinely Sharia-compliant						I feel unhappy or uneasy about it because of my faith		Yes	More competitive prices			Greater confidence in Sharia compliance				Ethical and values-aligned	Too expensive						Not sure	Yes	To provide a stable home for my family	No		
Male	29 - 44	South East	I own a home with a mortgage / HPP	Very important	No																									Yes, currently using	Yes								couldn't raise enough capital. and lump sum payment at end of term was not possible.	I feel unhappy or uneasy about it because of my faith		Yes							no lunp sum options, better rate,  higher mortgage value							didn't meet my needs at the time. not sure about now	Yes	Yes	To provide a stable home for my family	No		
Female	Prefer not to say	Prefer not to say	I own a home with a mortgage / HPP	Very important	No																									Yes, currently using	No		Didn't trust the providers					Already had a mortgage before learning about it		I feel unhappy or uneasy about it because of my faith		Yes	More competitive prices		Trusted recommendation						Too expensive			I'm unsure what they offer			Not sure	Not sure	To build generational wealth	No		razia_nazir@yahoo.co.uk
Female	45 - 59	West Midlands	I own a home with a mortgage / HPP	Very important	No																									Yes, currently using	Yes						Not aware of it			I feel unhappy or uneasy about it because of my faith		Yes				Greater confidence in Sharia compliance		Easier access and application					Not enough providers		I'm unsure how they are different to conventional		Yes	No	To provide a stable home for my family	Yes	Yes	
`;

// Function to map text values to numeric codes
function mapValueToCode(questionId, textValue) {
  const mappings = {
    'Q1': { // Gender
      'Male': '1',
      'Female': '2', 
      'Other': '3',
      'Prefer not to say': '4'
    },
    'Q2': { // Age
      '18 - 28': '1',
      '29 - 44': '2',
      '45 - 59': '3',
      '60 or above': '4',
      'Prefer not to say': '5'
    },
    'Q3': { // Region
      'London': '1',
      'South East': '2',
      'South West': '3',
      'East of England': '4',
      'West Midlands': '5',
      'East Midlands': '6',
      'Yorkshire & Humber': '7',
      'North West': '8',
      'North East': '9',
      'Scotland': '10',
      'Wales': '11',
      'Northern Ireland': '12',
      'Prefer not to say': '13'
    },
    'Q4': { // Housing status
      'I own a home with a mortgage / HPP': '1',
      'I own a home outright': '2',
      'I rent': '3',
      'I live with family': '4',
      'Other': '5',
      'Prefer not to say': '6'
    },
    'Q5': { // Importance of ethical alignment
      'Extremely important': '1',
      'Very important': '2',
      'Somewhat important': '3',
      'Not very important': '4',
      'Not important at all': '5'
    },
    'Q6': { // Used Islamic finance before
      'Yes, currently using': '1',
      'Yes, used in past': '2',
      'No': '3'
    }
  };
  
  return mappings[questionId]?.[textValue] || textValue;
}

// Parse the data
const lines = rawData.trim().split('\n');
const processedData = [];

lines.forEach((line, index) => {
  const columns = line.split('\t');
  const row = {};
  
  // Map basic demographics
  if (columns[0]) row['Q1'] = mapValueToCode('Q1', columns[0]);
  if (columns[1]) row['Q2'] = mapValueToCode('Q2', columns[1]);
  if (columns[2]) row['Q3'] = mapValueToCode('Q3', columns[2]);
  if (columns[3]) row['Q4'] = mapValueToCode('Q4', columns[3]);
  if (columns[4]) row['Q5'] = mapValueToCode('Q5', columns[4]);
  if (columns[5]) row['Q6'] = mapValueToCode('Q6', columns[5]);
  
  // Map remaining columns based on position
  // This is a simplified mapping - you may need to adjust based on actual survey structure
  for (let i = 6; i < columns.length; i++) {
    if (columns[i] && columns[i].trim()) {
      // Map to generic question IDs for now
      const questionId = `Q${i + 1}`;
      row[questionId] = columns[i].trim();
    }
  }
  
  processedData.push(row);
});

// Write to file
fs.writeFileSync('processed-survey-data-v2.json', JSON.stringify(processedData, null, 2));
console.log(`Processed ${processedData.length} survey responses`);
console.log('Sample row:', JSON.stringify(processedData[0], null, 2));
