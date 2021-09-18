### Version 1.3.31
- Update .gitignore
- Update api target url
- Handle 404 for association list
- Handle no association
- Move user to Subject

# CHANGELOG

## [current]

Update gitignore

Remove git_hook

Remove poor package.json

Remove poor .angulardoc

Remove location-micro-service

Rebuild Proxies path

Add post-receive hooks

Bumped version to 1.3.3

Display poste information

Fix console and add title service

Update contextual menu

Update poste router to route to view

Add component and poste interface

Add route and service for a single poste view

Remove AdminGuard for Orientations

Update access guard for standard user

Association view interface

Fix interface structure

Add FullAssociation interface

Recursive loop over an entity

Add rawTransform for a whole entity

Add Association View component and routing

Refactor contextual menu and links

Return 404 if no association

Remove log in interceptor

Remove console from orientation

Fix posteIds bad property

Create own template engine

Fix response and interface

Manage inactive accueillant interface

Update accueillant interface and api

Fix readonly code

Fix setUser as null

Fix param form for update and toggleStatus for keywords

Added one method in keyword service

Update Accueillant relation to User

Add symfony/cache

Bumped version to 1.3.2

Add headers and occurrences

Backend extract implementation

Implements download link

Add download button and api call

Bumped version to 1.3.1

Fix routing to home with a non admin CTB user

Add update password api methods

Pass dto to update password method

Update password interface

Add update password path

Update main toolbar title

Add user panel to interface

Fix mode method bug

Update toolbar title

Add type poste on list and link to poste

Bumped version to 1.3.0

Add routing to list after account add

Fix registerAccount method

Add accountRegister service and call

Add Account registration stack

Make association optional

Add ReflexionMethod helper to Persistence DTO

Add AccountDto implementation

Pass code to accueillant interface

Pass Accueillant datas to account component

Transmit accueillant model throw extra

Added account add component for accueillant

Add update and add account unimplemented methods

Add user deserialization

Add user entity while accueillant fetching

Update one to one relations between user and accueillant

Remove unused console

Add toolbarTitle

Bumped version to 1.2.3

Add previous cotisation method

Passing formArray from parent component

Output previous cotisation years value

Update changeDetection and label evaluation

Manage form array

Add PrevYearsCotisation component

Bumped version to 1.2.2

Fix filtering triggering methods

Move directive to set

Apply Orientation filtering to list

Implements filtering logic

Add orientation filtering strategies

Populate Filtering lists

Add Selected action methods

Add orientation panel to list

Add Association and Benevole controls

Add Orientation Panel component

Move message to soft delete

Switch to soft association delete

Bumped version to 1.2.11

Correct implementation for keywords filtering strategy

Fetch keywords from association list

Fix strategy keywords

Update affected keyword fetching

Bumped version to 1.2.1

Fix TypesPostes deserialization

Poste deserialization fix

Bumped version to 1.2.0

Reset keywords on assocation update

Update Association update form to reflect keywords as params

Keywords as params on association add

Add select keywords component

Update Keyword backend methods

Update management

Keyword frontend model

Param backend refactoring

Add keyword strategy for params

Add keyword badge to param list

Implements an app update dialog

Back button management

Disable back button

Added byCode in CommonRepository

Fix contact list

Fix Association Adresses

Create mail templates and send it

Update mail templates and traits

Update mail manager

Added php-template dependency

Bumped version to 1.1.9

Upgrade package to 1.1.9

Add Strategies for Benevole filtering

Add TypePoste filtering on Benevole Panel

Update Api annotations for Benevole filtering

Bumped version to 1.1.822

Upgrade package to 1.1.822

Fix circular dependencies for postes listing

Bumped version to 1.1.821

Updgrade package to 1.1.821

Change Poste call api for association list

Bumped version to 1.1.82

Bump package to 1.1.82

Add TypePoste filter strategy

Update association Model to manage types poste

Add Types Poste to Association short list

Fetch affected types de poste

Add route for affected types poste

Bumped version to 1.1.81

Add by Sigle keyword search

Ignore lib folder

Update Proxies path

Add route for getting associations by keyword

Bumped version to 1.1.8

Updgrade to 1.1.8

Update instruction view

Orientation instruction persistence

Angular code cleaning

Add Body annotation

IHM orientation instruction

Orientation instruction api stack

Add Motif Refus dialog component

Container on template for Orientation Instruction List

Add Instruction Orientation service and model

Clean Benevole List code

Fix Association and Benevole response

Fix attribute orientations name

Update Orientation DTO to return proper data structure

Import OrientationModule to app Module

Update docker compose network link

Add Orientation Module

Bumped version to 1.1.7

Upgrade version number

Add accueillant to update dto

Update benevole updating form

Update Accueillant api annotation benevole update

Update add benevole form for Accueillant selection

Add Accueillant relationship with Benevole

Update accueillant add and update forms (code)

Add code property and unique checking

Update user and service

Update generic persistence DTO

Make user update form

Get the ID of user if route match user_single

User resolver and route update

Add user single api route

Update decorator (remove poor methods)

Add active accueillant and reducer

Frontend update accueillant

API accueillant update

Fix null date api

Call accueillant post api

Add frontend accueillant stack

Update api accueillant stack

API DTO refactoring

Bumped version to 1.1.61

Updgrade do 1.1.61

Fix Domain duplication

Fix Benevole and Poste update backend DTO

Fix Port and parent send invocation

Add PHPMailer to Kernel, Service and Trait for mailing

Bumped version to 1.1.6

Upgrade to 1.1.6

Implements free search api and frontend service

Add free hand search frontend

Fix duplicate importe for PosteModel

Add Orientation management for One Benevole

Bumped version to 1.1.51

Patch to 1.1.51

Add Association suppression fullstack

Fix BenevoleAddDto

Refactor Association Postes to enable removing

Update Mode Benevolat controller

Bumped version to 1.1.5

Filter params on isActive status

Update isActive toggle status for params

Add isActive status toggle for params

Front end param status management

Remove JSON dump on Param form

Call to api Poste remove

Api poste removing

Update Poste remove dialog

Manage delete contextual menu

Add isDeletable attribute to Poste model

Add isDeletable attribute

Implements Poste Liste

Add poste list component

Add route to poste list

Api Poste update

Frontend poste update and routing

Add resolver for single poste route

Add update poste component

Add route for a single poste

Fix poste creation

Make migration for mode Benevolat

Add poste for benevole implementation

Add api annotations

Bumped version to 1.1.43

Upgrade to 1.1.43

Update Benevole removing

Fix Benevole removing with cascade

Add remove dialog component

## [v1.1.42]

Bumped version to 1.1.42

Upgrade to 1.1.42

Benevole frontend update

API updates for Benevole update

Fix Toolbar title expression changes

Refactor params to forkJoin

Add resolving and form loading

Add Benevole update

Add one method to fetch one Benevole

Add contextual menu

Routing to benevole update

Fix and beautify code

One Benevole implementation

## [v1.1.41]

Bumped version to 1.1.41

Reset filters as assocation list load

Fix trancheage api annotations

Add save method to tranche age manangement

Update Params api

Remove specific fields from param form

Bumped version to 1.1.4

Update to version 1.1.4

Fix contact form while association creation

Fix adress form management

Fix address replacement in list

Update address form management

Fix adresse form while association update

Manage cotisations and persistence

Remove cotisation array as creation

Bumped version to 1.1.31

Update toolbar title on pages

Some fixes

Update toolbar title display

Add main toolbar subject

Remove cotisation managing while adding association

Update adresse while association creation

Add isActive filtering

Add Archivage tab

Manage isActive and archivage datas

Add MatDialogModule

Add api annotation for isActive

Add missing fields to form

Fix height as min-height

Fix AssociationUpd and add missing fields

Bumped version to 1.1.3

Bump to 1.1.3

Move add button to toolbar

Hide list if content is to wide

Add GreaterThan validator

Fix Cancel button to restore editMode

Add key identifier to param structure

Update api annotations

Add key to params strategies

Bumped version to 1.1.2

Update to 1.1.2

Add tranche age call to action

Update tranche age model

Change to light-theme

Update app theme

Custom theme from CTB colors

Add version and copyright to bottom toolbar

Add Domain filtering

Update service to filter domains

End point for affected domains

Apply filters (cities)

Set filters

Add contacts and adresses

Add filter subject

Add filtering strategies and factory

Add cities filtering control

Restore angular-gauge

Add stack for Association Cities listing

Bumped version to 1.1.1

Update association list to full frontend

Update param api annotation for Domaine

Update to 1.1.1 version

Bumped version to 1.0.231

Update version number to 1.0.231

Route to list after insertion

Update side menu (benevole)

Add benevole toolbar

Add loader animation

Paginator localization

Add sort and paginator to benevole list

Add matsort module

Import ngx-moment

Added ngx-moment Module

Add Benevole list api endpoint

Add benevole listing

Connect to service on update

Add service to benevole api

Fix affectations if not passed

Refactor city and zipcode for Benevole

Bumped version to 1.1.0

Bump version

Fix contact persistance

Refactor association contact

Fix Adresse api annotation

Update frontend adresse persistance

Refactor Adresse persistance

Change api call method for adresse persistance

Refactor adresse update and list

Add adresse list from association

Add adresses from association fetching

Fix Doctrine type

Remove obsolete attributes

Add association_add route to api

Update Association dto after adresse and contact refactoring

Change to correct DTO

Update dto (contacts and adresses)

Add contact stack when association creation

Update adresse management

Add isSiege attribute

Add required true validator

Refactor city component

Remove console

Manage Adresse form

Adresse tab, form and behaviour

Add Entity annotations

Add Adresse stack and split Contact to Contact and Adresse

Exclude dist from frontend

Bumped version to 1.0.3

Add annotation for authorization

Manage association toolbar

Filter actions from user specifications

Remove spec file from panel component

Protect user routes

Convert to "real" entity when fetching a Proxy class

HttpInterceptor implementation (Bearer)

Add disconnect method

Fix signin dto

Fix user model

Add isAdmin to authorization dto

Add User full list route and stack

Scope pages to full height

Registration finalization

Fix this to self to avoid call redundance

Update User stack to handle association

Update after Promise refactoring

Update Cors management

Update guards to promise

Add User access in lateral menu

Update Kernel to handle authorization headers

Update Apache configuration allow authorization header

Protect routes with guard

Add routes specific guards

Add isAdmin property

Manager userModel

Manage routing after authentication

Add router module

Implements authentication success

Add token property

Add authentications methods

Add token and remove id after user authentication

Implements basic authentication

Add service to user module

Set headers to signin method

Add simple jwt generator

Update User signin method

Change password verification to password_verify

Add property like getter method

Add CustomHeader collection to Request object

Update User to add admin role and create fixture

Add security password and user dto

User stack backend update

Password security implementation

Form finalization

Add crypt and decrypt method Enigma based

Update module dependencies

Add user register interface and validator

User module, routing and model structure

Bumped version to 1.0.23

Refactor all params services

Update add and update association (domain refactoring)

Refactor domain Model

Update Domaine param stack

Domaine entity refactoring to Trait

Fix parent constructor invokation and update parent alias

Fix constructor invokation and aliases for parent entities

Fix constructor invokation and alias to inversedBy column

Fix parent constructor invokation

Update addEntityClass prototype

Add hasDependency method

Update entity dependencies

Refactor Deletable and ParamDTO to manage parentCol properly

Update hasDependency method

Add has method to filter element of an array

Add Body annotations to param controllers

Refactor params stack

Refactor param services

Refactoring param repositories

Bumped version to 1.0.22

Properly add or replace dataSource item

Make Categorie persistence

Update save and update category chain

Param service and repository refactoring

Move controller methods to parent Helper

Update Kernel and route collector to gather only Controllers

Add isDeletable param attribute

Manage deletable state for param entities

Add abstract param list

Add chips to material module

Param strategies

Add param structure resolver

Create specific param module

Add router link to params home

Bumped version to 1.0.21

Persisting Benevole entity implementation

Add Affectations to benevole profile

Update Benevole DTO methods

Clean code

Sets dto interface

Add validate button listener

Change to correct route

update some interfaces labels

Update main menu

Bumped version to 1.0.2

Update gauge to show postes and related associations

Add reducer for Poste active retreiving

Add api annotations to all_poste route

Push gauge in an expansion panel

Add angular-gauge

Add prescripteur frontend stack

Update StackConsole

Update Prescripteur entity to add

Add prescripteur stack

Finalize final step

Finalize step 3

Add setter for city and zipcode

Add output EventEmitter

Update params services to subscribe

Add Moment and Date adapter

Add city component to benevole stepper

Move city component in shared module

Add stepper to add benevole structure

Lazy load module Benevole

Add param services

Update models

Add add benevole component

Add lazy benevole module loading

Add BenevoleModule

Remove unused spec file

Add MatStepperModule

Update API annotation for params

Update SituationSocialeService

Update NiveauEtude stack

Update Fixture and stack maker

Update entities and relationships

Update controllers with categorie professionnelle

Params stack finalization

Stack maker with Repository and Service

Create stack CLI for SituationSociale

Add ModeBenevolat structure and service

Add modeBenevolat service to Poste

Update ModeBenevolat service and fixture

Add redirection to list after Poste insertion

Update PosteAddDto to take correct setters

Add TypePosteModel to poste list

Load poste list for an association

Add Api annotations for Poste retrieving

Add poste_association_list route

Add poste list structuration

Remove spec files

Update contact for addresses

Add poste model

Update association repository paging

Add Poste controller chain

Refactor Dto management

Extract Contact from Dto Association builder

Force isActive to TypePoste

Add Poste dto before persistence

Remove spec files

Add sexe control

Update API annotation for public and age

Add TypePublic entities

Update poste Model and interface

Add TypePublic api

Add tranche age control

Update tranche age fixture

Update Trait for parametrable tables

Add controller for TrancheAge

Add radio material module

Add button to add a Poste

Manage Poste form and models

Remove spec files

Update TypePoste fixture

Update TypePoste api

Update cors management for Console

Remove spec files

Add Poste model, service and data source

Transmit Association to Poste list

Refactor resolvers

Update contextual menu from association list

Add Post Listing component

Update App Module to lazy load Poste

Add poste add component

Add poste Module

Update querying in repositories

Update angulardoc.json

Add Fixture, Repositories and update Entities param tables

Add Trait for param tables

Bumped version to 1.0.1

Update domaine Entity to get it from short_list

Connect Association List to paginator

Create paginate association loader

Remove cotisations as association update

Update association entity annotation

Api Update association

Refactor cotisation frontend deserialization

Add helper module with split pipe

Update cotisation fields management

Update contact frontend and service

Contact update from api

Restore contact add form

Rename contact update selector

Update route to contact list

Update association module to contact update

Rename contact.component to contact-update

Add Association Contact List

Add contacts from Association api route

Return cotisation full data from api

Change association update form

Add contextual menu

Update Association Model and action

Show 2 contactForms if Model are hydrated

Refactor Association service and model

Fix getManager from EntityManager for removeKeyword method

Persist Association after keyword was removed

Manage keywords for association

Add remove keyword for an Association

Update comment for TransformInterface

Refactor Cors checked at Kernel create

Add keyword id from backend

Retrieve keywords from Association Model

Use of compareWith attribute for Domain selection

Update initialization Association Model

Load Association Contact Datas

Retreive an Association by id

Update AssociationDto for ById route

Update route and association resolver

Add resolver to add or update association

Update toast after insertion

Add Cors in Kernel

Remove src from kernel/Core/Http

Add toast after association insertion

Refactor PSR application and kernel

Update keyword front end management

Update Request URI management and route matchers

Fix AssociationService after repackaging

Remove console messages in decorator

Update ModelDecorator

Update production environment

Fix Console and fixtures classes

Sets association columns width

Add default value from model

Bumped version to 1.0.0

Fix isComplete method for contacts

Remove check mark if keyword already exists

Remove json control on contact view

Update association list

Update api annotation for domains

Refactor Folders and namespaces

Refactor Router and Route from AltoRoute

Fix single association entity return after insert

Add cotisation model and dto from frontend

add cotisations management, fix dump

Update frontend association dto

Update Cotisation Association Mapping

Refactor association controller to use Body annotation

Association add finalization

Route for associationAdd and stack

Send association dto to backend

Update association service

Refactor models and association dto

Refactor contact form

Add Association DTO

URL encode keyword search term

Connect keywords component to api

Add keyword backend controller

Cosmetic on keyword component

Add keyword component

Add required domain field

Add domain list to associaton add component

Load domains before app start

Remove logs from directive and decorators

Load domains at app startup

Refactor classes from Adapter to Serializer namespace

Cosmetic on TransformInterface

Add Association DTO as serializer

Update association frontend management

Update AltoRoute annotation manager

Update Domaine stack

Add annotations to location entity

Add Api annotation manager

Refactor Kernel and Request

Add Domaine controller

Fix Location controller

Refactor core/controller invoke method

Add Console and Fixtures

Refactor city selection

Move entities to monolithic app

Add city picker management

Beautify DI in ClassFactory

Add ClassFactory with Reflection to DI

Add cities search field

Refactor LocationRepository to get unique QueryBuilder and fix LocationController

Update contact entity to split zipcode and city

Configure Geometry type

Implements byZipCode query

Update docker configuration

fromLocationName implementation

Added location micro-service skeleton

Add cotisation management

Managing contact fieldset

Add grid flex system

Update decorators and contact checks

Add decorator implementation

Add fab button to create new association

Add data fixture for Domains

Add AppInitService at bootstrap

Add association-add page and update routes

Add panel and toolbar to association list

Create association datasource and table

Add association service and model

Update backend api route

Update interface to make footer inside container

Update AssociationList component to set title

Add Association module and routes

Add Association module

Add sticky bottom toolbar interface

Set app title

Add side menu

Add Material and PWA support

Angular doc update

Update .gitignore to exclude datas folder

Doctrine database migration

Add Association and Poste entities scheme

Initial Commit

## [v-1.3.3]

Bumped version to 1.3.3

Display poste information

Fix console and add title service

Update contextual menu

Update poste router to route to view

Add component and poste interface

Add route and service for a single poste view

Remove AdminGuard for Orientations

Update access guard for standard user

Association view interface

Fix interface structure

Add FullAssociation interface

Recursive loop over an entity

Add rawTransform for a whole entity

Add Association View component and routing

Refactor contextual menu and links

Return 404 if no association

Remove log in interceptor

Remove console from orientation

Fix posteIds bad property

Create own template engine

Fix response and interface

Manage inactive accueillant interface

Update accueillant interface and api

Fix readonly code

Fix setUser as null

Fix param form for update and toggleStatus for keywords

Added one method in keyword service

Update Accueillant relation to User

Add symfony/cache

## [v-1.3.2]

Bumped version to 1.3.2

Add headers and occurrences

Backend extract implementation

Implements download link

Add download button and api call

## [v-1.3.1]

Bumped version to 1.3.1

Fix routing to home with a non admin CTB user

Add update password api methods

Pass dto to update password method

Update password interface

Add update password path

Update main toolbar title

Add user panel to interface

Fix mode method bug

Update toolbar title

Add type poste on list and link to poste

## [v-1.3.0]

Bumped version to 1.3.0

Add routing to list after account add

Fix registerAccount method

Add accountRegister service and call

Add Account registration stack

Make association optional

Add ReflexionMethod helper to Persistence DTO

Add AccountDto implementation

Pass code to accueillant interface

Pass Accueillant datas to account component

Transmit accueillant model throw extra

Added account add component for accueillant

Add update and add account unimplemented methods

Add user deserialization

Add user entity while accueillant fetching

Update one to one relations between user and accueillant

Remove unused console

Add toolbarTitle

## [v-1.2.3]

Bumped version to 1.2.3

Add previous cotisation method

Passing formArray from parent component

Output previous cotisation years value

Update changeDetection and label evaluation

Manage form array

Add PrevYearsCotisation component

## [v-1.2.2]

Bumped version to 1.2.2

Fix filtering triggering methods

Move directive to set

Apply Orientation filtering to list

Implements filtering logic

Add orientation filtering strategies

Populate Filtering lists

Add Selected action methods

Add orientation panel to list

Add Association and Benevole controls

Add Orientation Panel component

Move message to soft delete

Switch to soft association delete

## [v-1.2.11]

Bumped version to 1.2.11

Correct implementation for keywords filtering strategy

Fetch keywords from association list

Fix strategy keywords

Update affected keyword fetching

## [v-1.2.1]

Bumped version to 1.2.1

Fix TypesPostes deserialization

Poste deserialization fix

## [v-1.2.0]

Bumped version to 1.2.0

Reset keywords on assocation update

Update Association update form to reflect keywords as params

Keywords as params on association add

Add select keywords component

Update Keyword backend methods

Update management

Keyword frontend model

Param backend refactoring

Add keyword strategy for params

Add keyword badge to param list

Implements an app update dialog

Back button management

Disable back button

Added byCode in CommonRepository

Fix contact list

Fix Association Adresses

Create mail templates and send it

Update mail templates and traits

Update mail manager

Added php-template dependency

## [v-1.1.9]

Bumped version to 1.1.9

Upgrade package to 1.1.9

Add Strategies for Benevole filtering

Add TypePoste filtering on Benevole Panel

Update Api annotations for Benevole filtering

## [v-1.1.822]

Bumped version to 1.1.822

Upgrade package to 1.1.822

Fix circular dependencies for postes listing

## [v-1.1.821]

Bumped version to 1.1.821

Updgrade package to 1.1.821

Change Poste call api for association list

## [v-1.1.82]

Bumped version to 1.1.82

Bump package to 1.1.82

Add TypePoste filter strategy

Update association Model to manage types poste

Add Types Poste to Association short list

Fetch affected types de poste

Add route for affected types poste

## [v-1.1.81]

Bumped version to 1.1.81

Add by Sigle keyword search

Ignore lib folder

Update Proxies path

Add route for getting associations by keyword

## [v-1.1.8]

Bumped version to 1.1.8

Updgrade to 1.1.8

Update instruction view

Orientation instruction persistence

Angular code cleaning

Add Body annotation

IHM orientation instruction

Orientation instruction api stack

Add Motif Refus dialog component

Container on template for Orientation Instruction List

Add Instruction Orientation service and model

Clean Benevole List code

Fix Association and Benevole response

Fix attribute orientations name

Update Orientation DTO to return proper data structure

Import OrientationModule to app Module

Update docker compose network link

Add Orientation Module

## [v-1.1.7]

Bumped version to 1.1.7

Upgrade version number

Add accueillant to update dto

Update benevole updating form

Update Accueillant api annotation benevole update

Update add benevole form for Accueillant selection

Add Accueillant relationship with Benevole

Update accueillant add and update forms (code)

Add code property and unique checking

Update user and service

Update generic persistence DTO

Make user update form

Get the ID of user if route match user_single

User resolver and route update

Add user single api route

Update decorator (remove poor methods)

Add active accueillant and reducer

Frontend update accueillant

API accueillant update

Fix null date api

Call accueillant post api

Add frontend accueillant stack

Update api accueillant stack

API DTO refactoring

## [v-1.1.61]

Bumped version to 1.1.61

Updgrade do 1.1.61

Fix Domain duplication

Fix Benevole and Poste update backend DTO

Fix Port and parent send invocation

Add PHPMailer to Kernel, Service and Trait for mailing

## [v-1.1.6]

Bumped version to 1.1.6

Upgrade to 1.1.6

Implements free search api and frontend service

Add free hand search frontend

Fix duplicate importe for PosteModel

Add Orientation management for One Benevole

## [v-1.1.51]

Bumped version to 1.1.51

Patch to 1.1.51

Add Association suppression fullstack

Fix BenevoleAddDto

Refactor Association Postes to enable removing

Update Mode Benevolat controller

## [v-1.1.5]

Bumped version to 1.1.5

Filter params on isActive status

Update isActive toggle status for params

Add isActive status toggle for params

Front end param status management

Remove JSON dump on Param form

Call to api Poste remove

Api poste removing

Update Poste remove dialog

Manage delete contextual menu

Add isDeletable attribute to Poste model

Add isDeletable attribute

Implements Poste Liste

Add poste list component

Add route to poste list

Api Poste update

Frontend poste update and routing

Add resolver for single poste route

Add update poste component

Add route for a single poste

Fix poste creation

Make migration for mode Benevolat

Add poste for benevole implementation

Add api annotations

## [v-1.1.43]

Bumped version to 1.1.43

Upgrade to 1.1.43

Update Benevole removing

Fix Benevole removing with cascade

Add remove dialog component

## [v-1.1.42]

Bumped version to 1.1.42

Upgrade to 1.1.42

Benevole frontend update

API updates for Benevole update

Fix Toolbar title expression changes

Refactor params to forkJoin

Add resolving and form loading

Add Benevole update

Add one method to fetch one Benevole

Add contextual menu

Routing to benevole update

Fix and beautify code

One Benevole implementation

Bumped version to 1.1.41

Reset filters as assocation list load

Fix trancheage api annotations

Add save method to tranche age manangement

Update Params api

Remove specific fields from param form

## [v-1.1.4]

Bumped version to 1.1.4

Update to version 1.1.4

Fix contact form while association creation

Fix adress form management

Fix address replacement in list

Update address form management

Fix adresse form while association update

Manage cotisations and persistence

Remove cotisation array as creation

## [v-1.1.31]

Bumped version to 1.1.31

Update toolbar title on pages

Some fixes

Update toolbar title display

Add main toolbar subject

Remove cotisation managing while adding association

Update adresse while association creation

Add isActive filtering

Add Archivage tab

Manage isActive and archivage datas

Add MatDialogModule

Add api annotation for isActive

Add missing fields to form

Fix height as min-height

Fix AssociationUpd and add missing fields

## [v-1.1.3]

Bumped version to 1.1.3

Bump to 1.1.3

Move add button to toolbar

Hide list if content is to wide

Add GreaterThan validator

Fix Cancel button to restore editMode

Add key identifier to param structure

Update api annotations

Add key to params strategies

Add tranche age call to action

Update tranche age model

## [v-1.1.2]

Bumped version to 1.1.2

Update to 1.1.2

Change to light-theme

Update app theme

Custom theme from CTB colors

Add version and copyright to bottom toolbar

Add Domain filtering

Update service to filter domains

End point for affected domains

Apply filters (cities)

Set filters

Add contacts and adresses

Add filter subject

Add filtering strategies and factory

Add cities filtering control

Restore angular-gauge

Add stack for Association Cities listing

## [v-1.1.1]

Bumped version to 1.1.1

Update association list to full frontend

Update param api annotation for Domaine

Update to 1.1.1 version

Bumped version to 1.0.231

Update version number to 1.0.231

Route to list after insertion

Update side menu (benevole)

Add benevole toolbar

Add loader animation

Paginator localization

Add sort and paginator to benevole list

Add matsort module

Import ngx-moment

Added ngx-moment Module

Add Benevole list api endpoint

Add benevole listing

Connect to service on update

Add service to benevole api

Fix affectations if not passed

Refactor city and zipcode for Benevole

## [v-1.1.0]

Bumped version to 1.1.0

Bump version

Fix contact persistance

Refactor association contact

Fix Adresse api annotation

Update frontend adresse persistance

Refactor Adresse persistance

Change api call method for adresse persistance

Refactor adresse update and list

Add adresse list from association

Add adresses from association fetching

Fix Doctrine type

Remove obsolete attributes

Add association_add route to api

Update Association dto after adresse and contact refactoring

Change to correct DTO

Update dto (contacts and adresses)

Add contact stack when association creation

Update adresse management

Add isSiege attribute

Add required true validator

Refactor city component

Remove console

Manage Adresse form

Adresse tab, form and behaviour

Add Entity annotations

Add Adresse stack and split Contact to Contact and Adresse

Exclude dist from frontend

## [v-1.0.3]

## [v-1.0.231]

Bumped version to 1.0.231

Update version number to 1.0.231

Route to list after insertion

Update side menu (benevole)

Add benevole toolbar

Add loader animation

Paginator localization

Add sort and paginator to benevole list

Add matsort module

Import ngx-moment

Added ngx-moment Module

Add Benevole list api endpoint

Add benevole listing

Connect to service on update

Add service to benevole api

Fix affectations if not passed

Refactor city and zipcode for Benevole

Bumped version to 1.1.0

Bump version

Fix contact persistance

Refactor association contact

Fix Adresse api annotation

Update frontend adresse persistance

Refactor Adresse persistance

Change api call method for adresse persistance

Refactor adresse update and list

Add adresse list from association

Add adresses from association fetching

Fix Doctrine type

Remove obsolete attributes

Add association_add route to api

Update Association dto after adresse and contact refactoring

Change to correct DTO

Update dto (contacts and adresses)

Add contact stack when association creation

Update adresse management

Add isSiege attribute

Add required true validator

Refactor city component

Remove console

Manage Adresse form

Adresse tab, form and behaviour

Add Entity annotations

Add Adresse stack and split Contact to Contact and Adresse

Exclude dist from frontend

Bumped version to 1.0.3

Add annotation for authorization

Manage association toolbar

Filter actions from user specifications

Remove spec file from panel component

Protect user routes

Convert to "real" entity when fetching a Proxy class

HttpInterceptor implementation (Bearer)

Add disconnect method

Fix signin dto

Fix user model

Add isAdmin to authorization dto

Add User full list route and stack

Scope pages to full height

Registration finalization

Fix this to self to avoid call redundance

Update User stack to handle association

Update after Promise refactoring

Update Cors management

Update guards to promise

Add User access in lateral menu

Update Kernel to handle authorization headers

Update Apache configuration allow authorization header

Protect routes with guard

Add routes specific guards

Add isAdmin property

Manager userModel

Manage routing after authentication

Add router module

Implements authentication success

Add token property

Add authentications methods

Add token and remove id after user authentication

Implements basic authentication

Add service to user module

Set headers to signin method

Add simple jwt generator

Update User signin method

Change password verification to password_verify

Add property like getter method

Add CustomHeader collection to Request object

Update User to add admin role and create fixture

Add security password and user dto

User stack backend update

Password security implementation

Form finalization

Add crypt and decrypt method Enigma based

Update module dependencies

Add user register interface and validator

User module, routing and model structure

## [v-1.0.23]

Bumped version to 1.0.23

Refactor all params services

Update add and update association (domain refactoring)

Refactor domain Model

Update Domaine param stack

Domaine entity refactoring to Trait

Fix parent constructor invokation and update parent alias

Fix constructor invokation and aliases for parent entities

Fix constructor invokation and alias to inversedBy column

Fix parent constructor invokation

Update addEntityClass prototype

Add hasDependency method

Update entity dependencies

Refactor Deletable and ParamDTO to manage parentCol properly

Update hasDependency method

Add has method to filter element of an array

Add Body annotations to param controllers

Refactor params stack

Refactor param services

Refactoring param repositories

## [v-1.0.22]

Bumped version to 1.0.22

Properly add or replace dataSource item

Make Categorie persistence

Update save and update category chain

Param service and repository refactoring

Move controller methods to parent Helper

Update Kernel and route collector to gather only Controllers

Add isDeletable param attribute

Manage deletable state for param entities

Add abstract param list

Add chips to material module

Param strategies

Add param structure resolver

Create specific param module

Add router link to params home

## [v-1.0.21]

Bumped version to 1.0.21

Persisting Benevole entity implementation

Add Affectations to benevole profile

Update Benevole DTO methods

Clean code

Sets dto interface

Add validate button listener

Change to correct route

update some interfaces labels

Update main menu

## [v-1.0.2]

Bumped version to 1.0.2

Update gauge to show postes and related associations

Add reducer for Poste active retreiving

Add api annotations to all_poste route

Push gauge in an expansion panel

Add angular-gauge

Add prescripteur frontend stack

Update StackConsole

Update Prescripteur entity to add

Add prescripteur stack

Finalize final step

Finalize step 3

Add setter for city and zipcode

Add output EventEmitter

Update params services to subscribe

Add Moment and Date adapter

Add city component to benevole stepper

Move city component in shared module

Add stepper to add benevole structure

Lazy load module Benevole

Add param services

Update models

Add add benevole component

Add lazy benevole module loading

Add BenevoleModule

Remove unused spec file

Add MatStepperModule

Update API annotation for params

Update SituationSocialeService

Update NiveauEtude stack

Update Fixture and stack maker

Update entities and relationships

Update controllers with categorie professionnelle

Params stack finalization

Stack maker with Repository and Service

Create stack CLI for SituationSociale

Add ModeBenevolat structure and service

Add modeBenevolat service to Poste

Update ModeBenevolat service and fixture

Add redirection to list after Poste insertion

Update PosteAddDto to take correct setters

Add TypePosteModel to poste list

Load poste list for an association

Add Api annotations for Poste retrieving

Add poste_association_list route

Add poste list structuration

Remove spec files

Update contact for addresses

Add poste model

Update association repository paging

Add Poste controller chain

Refactor Dto management

Extract Contact from Dto Association builder

Force isActive to TypePoste

Add Poste dto before persistence

Remove spec files

Add sexe control

Update API annotation for public and age

Add TypePublic entities

Update poste Model and interface

Add TypePublic api

Add tranche age control

Update tranche age fixture

Update Trait for parametrable tables

Add controller for TrancheAge

Add radio material module

Add button to add a Poste

Manage Poste form and models

Remove spec files

Update TypePoste fixture

Update TypePoste api

Update cors management for Console

Remove spec files

Add Poste model, service and data source

Transmit Association to Poste list

Refactor resolvers

Update contextual menu from association list

Add Post Listing component

Update App Module to lazy load Poste

Add poste add component

Add poste Module

Update querying in repositories

Update angulardoc.json

Add Fixture, Repositories and update Entities param tables

Add Trait for param tables

## [v-1.0.1]

Bumped version to 1.0.1

Update domaine Entity to get it from short_list

Connect Association List to paginator

Create paginate association loader

Remove cotisations as association update

Update association entity annotation

Api Update association

Refactor cotisation frontend deserialization

Add helper module with split pipe

Update cotisation fields management

Update contact frontend and service

Contact update from api

Restore contact add form

Rename contact update selector

Update route to contact list

Update association module to contact update

Rename contact.component to contact-update

Add Association Contact List

Add contacts from Association api route

Return cotisation full data from api

Change association update form

Add contextual menu

Update Association Model and action

Show 2 contactForms if Model are hydrated

Refactor Association service and model

Fix getManager from EntityManager for removeKeyword method

Persist Association after keyword was removed

Manage keywords for association

Add remove keyword for an Association

Update comment for TransformInterface

Refactor Cors checked at Kernel create

Add keyword id from backend

Retrieve keywords from Association Model

Use of compareWith attribute for Domain selection

Update initialization Association Model

Load Association Contact Datas

Retreive an Association by id

Update AssociationDto for ById route

Update route and association resolver

Add resolver to add or update association

Update toast after insertion

Add Cors in Kernel

Remove src from kernel/Core/Http

Add toast after association insertion

Refactor PSR application and kernel

Update keyword front end management

Update Request URI management and route matchers

Fix AssociationService after repackaging

Remove console messages in decorator

Update ModelDecorator

Update production environment

Fix Console and fixtures classes

Sets association columns width

Add default value from model

## [v-1.0.0]

Bumped version to 1.0.0

Fix isComplete method for contacts

Remove check mark if keyword already exists

Remove json control on contact view

Update association list

Update api annotation for domains

Refactor Folders and namespaces

Refactor Router and Route from AltoRoute

Fix single association entity return after insert

Add cotisation model and dto from frontend

add cotisations management, fix dump

Update frontend association dto

Update Cotisation Association Mapping

Refactor association controller to use Body annotation

Association add finalization

Route for associationAdd and stack

Send association dto to backend

Update association service

Refactor models and association dto

Refactor contact form

Add Association DTO

URL encode keyword search term

Connect keywords component to api

Add keyword backend controller

Cosmetic on keyword component

Add keyword component

Add required domain field

Add domain list to associaton add component

Load domains before app start

Remove logs from directive and decorators

Load domains at app startup

Refactor classes from Adapter to Serializer namespace

Cosmetic on TransformInterface

Add Association DTO as serializer

Update association frontend management

Update AltoRoute annotation manager

Update Domaine stack

Add annotations to location entity

Add Api annotation manager

Refactor Kernel and Request

Add Domaine controller

Fix Location controller

Refactor core/controller invoke method

Add Console and Fixtures

Refactor city selection

Move entities to monolithic app

Add city picker management

Beautify DI in ClassFactory

Add ClassFactory with Reflection to DI

Add cities search field

Refactor LocationRepository to get unique QueryBuilder and fix LocationController

Update contact entity to split zipcode and city

Configure Geometry type

Implements byZipCode query

Update docker configuration

fromLocationName implementation

Added location micro-service skeleton

Add cotisation management

Managing contact fieldset

Add grid flex system

Update decorators and contact checks

Add decorator implementation

Add fab button to create new association

Add data fixture for Domains

Add AppInitService at bootstrap

Add association-add page and update routes

Add panel and toolbar to association list

Create association datasource and table

Add association service and model

Update backend api route

Update interface to make footer inside container

Update AssociationList component to set title

Add Association module and routes

Add Association module

Add sticky bottom toolbar interface

Set app title

Add side menu

Add Material and PWA support

Angular doc update

Update .gitignore to exclude datas folder

Doctrine database migration

Add Association and Poste entities scheme

Initial Commit
