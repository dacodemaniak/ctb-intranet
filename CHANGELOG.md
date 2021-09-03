### Version 1.3.3
- Merge tag 'v-1.3.2' into devel
- Add symfony/cache
- Update Accueillant relation to User
- Added one method in keyword service
- Fix param form for update and toggleStatus for keywords
- Fix setUser as null
- Fix readonly code
- Update accueillant interface and api
- Manage inactive accueillant interface
- Fix response and interface
- Create own template engine
- Fix posteIds bad property
- Remove console from orientation
- Remove log in interceptor
- Return 404 if no association
- Refactor contextual menu and links
- Add Association View component and routing
- Add rawTransform for a whole entity
- Recursive loop over an entity
- Add FullAssociation interface
- Fix interface structure
- Association view interface
- Update access guard for standard user
- Remove AdminGuard for Orientations
- Add route and service for a single poste view
- Add component and poste interface
- Update poste router to route to view
- Update contextual menu
- Fix console and add title service
- Display poste information

### Version 1.3.2
- Merge tag 'v-1.3.1' into devel
- Add download button and api call
- Implements download link
- Backend extract implementation
- Add headers and occurrences

### Version 1.3.1
- Merge tag 'v-1.3.0' into devel
- Add type poste on list and link to poste
- Update toolbar title
- Fix mode method bug
- Add user panel to interface
- Update main toolbar title
- Add update password path
- Update password interface
- Pass dto to update password method
- Add update password api methods
- Fix routing to home with a non admin CTB user

### Version 1.3.0
- Merge tag 'v-1.2.3' into devel
- Add toolbarTitle
- Remove unused console
- Update one to one relations between user and accueillant
- Add user entity while accueillant fetching
- Add user deserialization
- Add update and add account unimplemented methods
- Added account add component for accueillant
- Transmit accueillant model throw extra
- Pass Accueillant datas to account component
- Pass code to accueillant interface
- Add AccountDto implementation
- Add ReflexionMethod helper to Persistence DTO
- Make association optional
- Add Account registration stack
- Add accountRegister service and call
- Fix registerAccount method
- Add routing to list after account add

### Version 1.2.3
- Merge tag 'v-1.2.2' into devel
- Add PrevYearsCotisation component
- Manage form array
- Update changeDetection and label evaluation
- Output previous cotisation years value
- Passing formArray from parent component
- Add previous cotisation method

### Version 1.2.2
- Merge tag 'v-1.2.11' into devel
- Switch to soft association delete
- Move message to soft delete
- Add Orientation Panel component
- Add Association and Benevole controls
- Add orientation panel to list
- Add Selected action methods
- Populate Filtering lists
- Add orientation filtering strategies
- Implements filtering logic
- Apply Orientation filtering to list
- Move directive to set
- Fix filtering triggering methods

### Version 1.2.11
- Merge tag 'v-1.2.1' into devel
- Update affected keyword fetching
- Fix strategy keywords
- Fetch keywords from association list
- Correct implementation for keywords filtering strategy

### Version 1.2.1
- Merge tag 'v-1.2.0' into devel
- Poste deserialization fix
- Fix TypesPostes deserialization

### Version 1.2.0
- Merge tag 'v-1.1.9' into devel
- Added php-template dependency
- Update mail manager
- Update mail templates and traits
- Create mail templates and send it
- Fix Association Adresses
- Fix contact list
- Added byCode in CommonRepository
- Disable back button
- Back button management
- Implements an app update dialog
- Add keyword badge to param list
- Add keyword strategy for params
- Param backend refactoring
- Keyword frontend model
- Update management
- Update Keyword backend methods
- Add select keywords component
- Keywords as params on association add
- Update Association update form to reflect keywords as params
- Reset keywords on assocation update

### Version 1.1.9
- Merge tag 'v-1.1.822' into devel
- Update Api annotations for Benevole filtering
- Add TypePoste filtering on Benevole Panel
- Add Strategies for Benevole filtering
- Upgrade package to 1.1.9

### Version 1.1.822
- Merge tag 'v-1.1.821' into devel
- Fix circular dependencies for postes listing
- Upgrade package to 1.1.822

### Version 1.1.821
- Merge tag 'v-1.1.82' into devel
- Change Poste call api for association list
- Updgrade package to 1.1.821

### Version 1.1.82
- Merge tag 'v-1.1.81' into devel
- Add route for affected types poste
- Fetch affected types de poste
- Add Types Poste to Association short list
- Update association Model to manage types poste
- Add TypePoste filter strategy
- Bump package to 1.1.82

### Version 1.1.81
- Merge tag 'v-1.1.8' into devel
- Add route for getting associations by keyword
- Update Proxies path
- Ignore lib folder
- Add by Sigle keyword search

### Version 1.1.8
- Merge tag 'v-1.1.7' into devel
- Add Orientation Module
- Update docker compose network link
- Import OrientationModule to app Module
- Update Orientation DTO to return proper data structure
- Fix attribute orientations name
- Fix Association and Benevole response
- Clean Benevole List code
- Add Instruction Orientation service and model
- Container on template for Orientation Instruction List
- Add Motif Refus dialog component
- Orientation instruction api stack
- IHM orientation instruction
- Add Body annotation
- Angular code cleaning
- Orientation instruction persistence
- Update instruction view
- Updgrade to 1.1.8

### Version 1.1.7
- Merge tag 'v-1.1.61' into devel
- API DTO refactoring
- Update api accueillant stack
- Add frontend accueillant stack
- Call accueillant post api
- Fix null date api
- API accueillant update
- Frontend update accueillant
- Add active accueillant and reducer
- Update decorator (remove poor methods)
- Add user single api route
- User resolver and route update
- Get the ID of user if route match user_single
- Make user update form
- Update generic persistence DTO
- Update user and service
- Add code property and unique checking
- Update accueillant add and update forms (code)
- Add Accueillant relationship with Benevole
- Update add benevole form for Accueillant selection
- Update Accueillant api annotation benevole update
- Update benevole updating form
- Add accueillant to update dto
- Upgrade version number

### Version 1.1.61
- Merge tag 'v-1.1.6' into devel
- Add PHPMailer to Kernel, Service and Trait for mailing
- Fix Port and parent send invocation
- Fix Benevole and Poste update backend DTO
- Fix Domain duplication
- Updgrade do 1.1.61

### Version 1.1.6
- Merge tag 'v-1.1.51' into devel
- Add Orientation management for One Benevole
- Fix duplicate importe for PosteModel
- Add free hand search frontend
- Implements free search api and frontend service
- Upgrade to 1.1.6

### Version 1.1.51
- Merge tag 'v-1.1.5' into devel
- Update Mode Benevolat controller
- Refactor Association Postes to enable removing
- Merge tag 'v-posteRemoving' into devel
- Fix BenevoleAddDto
- Merge tag 'v-benevoleAddFix' into devel
- Add Association suppression fullstack
- Patch to 1.1.51

### Version 1.1.5
- Merge tag 'v-1.1.43' into devel
- Add api annotations
- Add poste for benevole implementation
- Make migration for mode Benevolat
- Fix poste creation
- Add route for a single poste
- Add update poste component
- Add resolver for single poste route
- Frontend poste update and routing
- Api Poste update
- Add route to poste list
- Add poste list component
- Implements Poste Liste
- Add isDeletable attribute
- Add isDeletable attribute to Poste model
- Manage delete contextual menu
- Update Poste remove dialog
- Api poste removing
- Call to api Poste remove
- Remove JSON dump on Param form
- Front end param status management
- Add isActive status toggle for params
- Update isActive toggle status for params
- Filter params on isActive status

### Version 1.1.43
- Merge tag 'v-1.1.42' into devel
- Add remove dialog component
- Fix Benevole removing with cascade
- Update Benevole removing
- Upgrade to 1.1.43

### Version 1.1.42
- Merge tag 'v-1.1.41' into devel
- One Benevole implementation
- Fix and beautify code
- Routing to benevole update
- Add contextual menu
- Add one method to fetch one Benevole
- Add Benevole update
- Add resolving and form loading
- Refactor params to forkJoin
- Fix Toolbar title expression changes
- API updates for Benevole update
- Benevole frontend update
- Upgrade to 1.1.42

### Version 1.1.41
- Merge tag 'v-1.1.4' into devel
- Remove specific fields from param form
- Update Params api
- Add save method to tranche age manangement
- Fix trancheage api annotations
- Reset filters as assocation list load

### Version 1.1.4
- Merge tag 'v-1.1.31' into devel
- Remove cotisation array as creation
- Manage cotisations and persistence
- Fix adresse form while association update
- Update address form management
- Fix address replacement in list
- Fix adress form management
- Fix contact form while association creation
- Update to version 1.1.4

### Version 1.1.31
- Merge tag 'v-1.1.3' into devel
- Fix AssociationUpd and add missing fields
- Fix height as min-height
- Add missing fields to form
- Add api annotation for isActive
- Add MatDialogModule
- Manage isActive and archivage datas
- Add Archivage tab
- Add isActive filtering
- Update adresse while association creation
- Remove cotisation managing while adding association
- Add main toolbar subject
- Update toolbar title display
- Some fixes
- Update toolbar title on pages

### Version 1.1.3
- Bump to 1.1.3

### Version 1.1.2
- Merge tag 'v-1.1.1' into devel
- Add stack for Association Cities listing
- Restore angular-gauge
- Add cities filtering control
- Add filtering strategies and factory
- Add filter subject
- Add contacts and adresses
- Set filters
- Apply filters (cities)
- End point for affected domains
- Update service to filter domains
- Add Domain filtering
- Add version and copyright to bottom toolbar
- Custom theme from CTB colors
- Update app theme
- Change to light-theme
- Update to 1.1.2

### Version 1.1.1
- Merge tag 'v-1.0.231' into devel
- Update to 1.1.1 version
- Update param api annotation for Domaine
- Update association list to full frontend

### Version 1.0.231
- Merge tag 'v-1.1.0' into devel
- Refactor city and zipcode for Benevole
- Fix affectations if not passed
- Add service to benevole api
- Connect to service on update
- Add benevole listing
- Add Benevole list api endpoint
- Added ngx-moment Module
- Import ngx-moment
- Add matsort module
- Add sort and paginator to benevole list
- Paginator localization
- Add loader animation
- Add benevole toolbar
- Update side menu (benevole)
- Route to list after insertion
- Update version number to 1.0.231

### Version 1.1.0
- Merge tag 'v-1.0.3' into devel
- Exclude dist from frontend
- Add Adresse stack and split Contact to Contact and Adresse
- Add Entity annotations
- Adresse tab, form and behaviour
- Manage Adresse form
- Remove console
- Refactor city component
- Add required true validator
- Add isSiege attribute
- Update adresse management
- Add contact stack when association creation
- Update dto (contacts and adresses)
- Change to correct DTO
- Update Association dto after adresse and contact refactoring
- Add association_add route to api
- Remove obsolete attributes
- Fix Doctrine type
- Add adresses from association fetching
- Add adresse list from association
- Refactor adresse update and list
- Change api call method for adresse persistance
- Refactor Adresse persistance
- Update frontend adresse persistance
- Fix Adresse api annotation
- Refactor association contact
- Fix contact persistance
- Bump version

### Version 1.0.3
- Merge tag 'v-1.0.23' into devel
- User module, routing and model structure
- Add user register interface and validator
- Update module dependencies
- Add crypt and decrypt method Enigma based
- Form finalization
- Password security implementation
- User stack backend update
- Add security password and user dto
- Update User to add admin role and create fixture
- Add CustomHeader collection to Request object
- Add property like getter method
- Change password verification to password_verify
- Update User signin method
- Add simple jwt generator
- Set headers to signin method
- Add service to user module
- Implements basic authentication
- Add token and remove id after user authentication
- Add authentications methods
- Add token property
- Implements authentication success
- Add router module
- Manage routing after authentication
- Manager userModel
- Add isAdmin property
- Add routes specific guards
- Protect routes with guard
- Update Apache configuration allow authorization header
- Update Kernel to handle authorization headers
- Add User access in lateral menu
- Update guards to promise
- Update Cors management
- Update after Promise refactoring
- Update User stack to handle association
- Fix this to self to avoid call redundance
- Registration finalization
- Scope pages to full height
- Add User full list route and stack
- Add isAdmin to authorization dto
- Fix user model
- Fix signin dto
- Add disconnect method
- HttpInterceptor implementation (Bearer)
- Convert to "real" entity when fetching a Proxy class
- Protect user routes
- Remove spec file from panel component
- Filter actions from user specifications
- Manage association toolbar
- Add annotation for authorization

### Version 1.0.23
- Merge tag 'v-1.0.22' into devel
- Refactoring param repositories
- Refactor param services
- Refactor params stack
- Add Body annotations to param controllers
- Add has method to filter element of an array
- Update hasDependency method
- Refactor Deletable and ParamDTO to manage parentCol properly
- Update entity dependencies
- Add hasDependency method
- Update addEntityClass prototype
- Fix parent constructor invokation
- Fix constructor invokation and alias to inversedBy column
- Fix constructor invokation and aliases for parent entities
- Fix parent constructor invokation and update parent alias
- Domaine entity refactoring to Trait
- Update Domaine param stack
- Refactor domain Model
- Update add and update association (domain refactoring)
- Refactor all params services

### Version 1.0.22
- Merge tag 'v-1.0.21' into devel
- Add router link to params home
- Create specific param module
- Add param structure resolver
- Param strategies
- Add chips to material module
- Add abstract param list
- Manage deletable state for param entities
- Add isDeletable param attribute
- Update Kernel and route collector to gather only Controllers
- Move controller methods to parent Helper
- Param service and repository refactoring
- Update save and update category chain
- Make Categorie persistence
- Properly add or replace dataSource item

### Version 1.0.21
- Merge tag 'v-1.0.2' into devel
- Update main menu
- update some interfaces labels
- Change to correct route
- Add validate button listener
- Sets dto interface
- Clean code
- Update Benevole DTO methods
- Add Affectations to benevole profile
- Persisting Benevole entity implementation

### Version 1.0.2
- Merge tag 'v-1.0.1' into devel
- Add Trait for param tables
- Add Fixture, Repositories and update Entities param tables
- Update angulardoc.json
- Update querying in repositories
- Add poste Module
- Add poste add component
- Update App Module to lazy load Poste
- Add Post Listing component
- Update contextual menu from association list
- Refactor resolvers
- Transmit Association to Poste list
- Add Poste model, service and data source
- Remove spec files
- Update cors management for Console
- Update TypePoste api
- Update TypePoste fixture
- Remove spec files
- Manage Poste form and models
- Add button to add a Poste
- Add radio material module
- Add controller for TrancheAge
- Update Trait for parametrable tables
- Update tranche age fixture
- Add tranche age control
- Add TypePublic api
- Update poste Model and interface
- Add TypePublic entities
- Update API annotation for public and age
- Add sexe control
- Remove spec files
- Add Poste dto before persistence
- Force isActive to TypePoste
- Extract Contact from Dto Association builder
- Refactor Dto management
- Add Poste controller chain
- Update association repository paging
- Add poste model
- Update contact for addresses
- Remove spec files
- Add poste list structuration
- Add poste_association_list route
- Add Api annotations for Poste retrieving
- Load poste list for an association
- Add TypePosteModel to poste list
- Update PosteAddDto to take correct setters
- Add redirection to list after Poste insertion
- Update ModeBenevolat service and fixture
- Add modeBenevolat service to Poste
- Add ModeBenevolat structure and service
- Create stack CLI for SituationSociale
- Stack maker with Repository and Service
- Params stack finalization
- Update controllers with categorie professionnelle
- Update entities and relationships
- Update Fixture and stack maker
- Update NiveauEtude stack
- Update SituationSocialeService
- Update API annotation for params
- Add MatStepperModule
- Remove unused spec file
- Add BenevoleModule
- Add lazy benevole module loading
- Add add benevole component
- Update models
- Add param services
- Lazy load module Benevole
- Add stepper to add benevole structure
- Move city component in shared module
- Add city component to benevole stepper
- Add Moment and Date adapter
- Update params services to subscribe
- Add output EventEmitter
- Add setter for city and zipcode
- Finalize step 3
- Finalize final step
- Add prescripteur stack
- Update Prescripteur entity to add
- Update StackConsole
- Add prescripteur frontend stack
- Add angular-gauge
- Push gauge in an expansion panel
- Add api annotations to all_poste route
- Add reducer for Poste active retreiving
- Update gauge to show postes and related associations

### Version 1.0.1
- Merge tag 'v-1.0.0' into devel
- Add default value from model
- Sets association columns width
- Fix Console and fixtures classes
- Update production environment
- Update ModelDecorator
- Remove console messages in decorator
- Fix AssociationService after repackaging
- Update Request URI management and route matchers
- Update keyword front end management
- Refactor PSR application and kernel
- Add toast after association insertion
- Remove src from kernel/Core/Http
- Add Cors in Kernel
- Update toast after insertion
- Add resolver to add or update association
- Update route and association resolver
- Update AssociationDto for ById route
- Retreive an Association by id
- Load Association Contact Datas
- Update initialization Association Model
- Use of compareWith attribute for Domain selection
- Retrieve keywords from Association Model
- Add keyword id from backend
- Refactor Cors checked at Kernel create
- Update comment for TransformInterface
- Add remove keyword for an Association
- Manage keywords for association
- Persist Association after keyword was removed
- Fix getManager from EntityManager for removeKeyword method
- Refactor Association service and model
- Show 2 contactForms if Model are hydrated
- Update Association Model and action
- Add contextual menu
- Change association update form
- Return cotisation full data from api
- Add contacts from Association api route
- Add Association Contact List
- Rename contact.component to contact-update
- Update association module to contact update
- Update route to contact list
- Rename contact update selector
- Restore contact add form
- Contact update from api
- Update contact frontend and service
- Update cotisation fields management
- Add helper module with split pipe
- Refactor cotisation frontend deserialization
- Api Update association
- Update association entity annotation
- Remove cotisations as association update
- Create paginate association loader
- Connect Association List to paginator
- Update domaine Entity to get it from short_list

### Version 0.0.0
- Initial Commit
- Add Association and Poste entities scheme
- Doctrine database migration
- Update .gitignore to exclude datas folder
- Angular doc update
- Add Material and PWA support
- Add side menu
- Set app title
- Add sticky bottom toolbar interface
- Add Association module
- Add Association module and routes
- Update AssociationList component to set title
- Update interface to make footer inside container
- Update backend api route
- Add association service and model
- Create association datasource and table
- Add panel and toolbar to association list
- Add association-add page and update routes
- Add AppInitService at bootstrap
- Add data fixture for Domains
- Add fab button to create new association
- Add decorator implementation
- Update decorators and contact checks
- Add grid flex system
- Managing contact fieldset
- Add cotisation management
- Added location micro-service skeleton
- fromLocationName implementation
- Update docker configuration
- Implements byZipCode query
- Configure Geometry type
- Update contact entity to split zipcode and city
- Refactor LocationRepository to get unique QueryBuilder and fix LocationController
- Add cities search field
- Add ClassFactory with Reflection to DI
- Beautify DI in ClassFactory
- Add city picker management
- Move entities to monolithic app
- Refactor city selection
- Add Console and Fixtures
- Refactor core/controller invoke method
- Fix Location controller
- Add Domaine controller
- Refactor Kernel and Request
- Add Api annotation manager
- Add annotations to location entity
- Update Domaine stack
- Update AltoRoute annotation manager
- Update association frontend management
- Add Association DTO as serializer
- Cosmetic on TransformInterface
- Refactor classes from Adapter to Serializer namespace
- Load domains at app startup
- Remove logs from directive and decorators
- Load domains before app start
- Add domain list to associaton add component
- Add required domain field
- Add keyword component
- Cosmetic on keyword component
- Add keyword backend controller
- Connect keywords component to api
- URL encode keyword search term
- Add Association DTO
- Refactor contact form
- Refactor models and association dto
- Update association service
- Send association dto to backend
- Route for associationAdd and stack
- Association add finalization
- Refactor association controller to use Body annotation
- Update Cotisation Association Mapping
- Update frontend association dto
- add cotisations management, fix dump
- Add cotisation model and dto from frontend
- Fix single association entity return after insert
- Refactor Router and Route from AltoRoute
- Refactor Folders and namespaces
- Update api annotation for domains
- Update association list
- Remove json control on contact view
- Remove check mark if keyword already exists
- Fix isComplete method for contacts
